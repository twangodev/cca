<script lang="ts">
	import { onMount } from 'svelte';
	import { browser } from '$app/environment';
	import WGSL from '$lib/shaders/bloom.wgsl?raw';

	let { class: className }: { class?: string } = $props();

	// Hardcoded resting speed — no pulse/scroll wiring on the auth background.
	const speed = 1;

	let canvas = $state<HTMLCanvasElement | undefined>();
	let status = $state<'init' | 'ready' | 'unsupported'>('init');
	let showFallback = $state(false);

	// WebGPU types aren't in the project's lib set; use `any` for the GPU handles.
	type GPUState = {
		device: any;
		ctx: any;
		pipeline: any;
		uniformBuffer: any;
		bindGroup: any;
	};
	let gpu: GPUState | null = null;
	let raf: number | undefined;
	let shaderTime = 0;
	let lastFrameMs = 0;

	// Coarse-pointer/no-hover ≈ touch device. Used to dial back the idle render
	// rate and the pixel count so phones don't cook. Computed inside onMount
	// (no window during SSR); fall back to desktop assumptions until then.
	let isMobile = false;

	// Idle render target — the bloom barely moves at resting speed, so render
	// this many times per second when nothing is animating. Recomputed once the
	// mobile flag is known (inside onMount).
	let idleTargetHz = 60;
	let framesPerRender = 5; // refined after detectRefreshRate() runs
	let frameCount = 0;

	function hexToRgbF(hex: string): [number, number, number] {
		const m = hex
			.trim()
			.replace('#', '')
			.match(/^([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
		if (!m) return [1, 0.34, 0.13];
		return [parseInt(m[1], 16) / 255, parseInt(m[2], 16) / 255, parseInt(m[3], 16) / 255];
	}

	function resizeCanvas() {
		if (!canvas) return;
		const rect = canvas.getBoundingClientRect();
		const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 2);
		const w = Math.max(1, Math.floor(rect.width * dpr));
		const h = Math.max(1, Math.floor(rect.height * dpr));
		if (canvas.width !== w) canvas.width = w;
		if (canvas.height !== h) canvas.height = h;
	}

	async function initWebGPU() {
		if (!canvas) return;
		const nav = navigator as any;
		if (!nav.gpu) {
			status = 'unsupported';
			return;
		}
		try {
			const adapter = await nav.gpu.requestAdapter();
			if (!adapter) {
				status = 'unsupported';
				return;
			}
			const device = await adapter.requestDevice();
			const ctx = canvas.getContext('webgpu');
			if (!ctx) {
				status = 'unsupported';
				return;
			}
			const format = nav.gpu.getPreferredCanvasFormat();
			(ctx as any).configure({ device, format, alphaMode: 'opaque' });

			const module = device.createShaderModule({ code: WGSL });
			const pipeline = device.createRenderPipeline({
				layout: 'auto',
				vertex: { module, entryPoint: 'vs_main' },
				fragment: { module, entryPoint: 'fs_main', targets: [{ format }] },
				primitive: { topology: 'triangle-list' }
			});

			const uniformBuffer = device.createBuffer({
				// 16 bytes scalars + 4 * vec4<f32> = 80 bytes (peak/mid/deep/ink)
				size: 80,
				usage: 0x40 | 0x08 // UNIFORM | COPY_DST
			});

			const bindGroup = device.createBindGroup({
				layout: pipeline.getBindGroupLayout(0),
				entries: [{ binding: 0, resource: { buffer: uniformBuffer } }]
			});

			gpu = { device, ctx, pipeline, uniformBuffer, bindGroup };
			// Skip the initial heightfield phase that puts a bright peak right at
			// the top-left corner on first paint.
			shaderTime = 300;
			lastFrameMs = performance.now();
			detectRefreshRate();
			tick(); // submit the first frame BEFORE flipping the visible flag
			// Wait for the GPU to actually finish rendering it; otherwise the canvas
			// can begin fading in over a still-uninitialized surface (browsers show
			// that as a white flash, typically top-left).
			device.queue.onSubmittedWorkDone().then(() => {
				status = 'ready';
			});
		} catch (err) {
			console.warn('[bloom-shader] WebGPU init failed:', err);
			status = 'unsupported';
		}
	}

	function detectRefreshRate() {
		let firstTs = 0;
		let samples = 0;
		const SAMPLE_COUNT = 10;

		const sample = (ts: number) => {
			if (samples === 0) {
				firstTs = ts;
			} else if (samples >= SAMPLE_COUNT) {
				const hz = Math.round((SAMPLE_COUNT * 1000) / (ts - firstTs));
				framesPerRender = Math.max(1, Math.round(hz / idleTargetHz));
				return;
			}
			samples++;
			requestAnimationFrame(sample);
		};
		requestAnimationFrame(sample);
	}

	function tick() {
		if (!gpu || !canvas) return;
		frameCount++;

		// At resting speed, render once every framesPerRender ticks.
		if (frameCount < framesPerRender) {
			raf = requestAnimationFrame(tick);
			return;
		}
		frameCount = 0;

		const now = performance.now();
		const dt = (now - lastFrameMs) / 1000;
		lastFrameMs = now;
		shaderTime += dt * speed;
		const t = shaderTime;
		const w = canvas.width;
		const h = canvas.height;

		const styles = getComputedStyle(document.documentElement);
		const noiseOp = parseFloat(styles.getPropertyValue('--noise-opacity')) || 0.12;
		const peak = hexToRgbF(styles.getPropertyValue('--bloom-peak').trim() || '#ff5722');
		const mid = hexToRgbF(styles.getPropertyValue('--bloom-mid').trim() || '#c2410c');
		const deep = hexToRgbF(styles.getPropertyValue('--bloom-deep').trim() || '#5a1f0a');
		const ink = hexToRgbF(styles.getPropertyValue('--bloom-ink').trim() || '#030302');
		const tonemap = parseFloat(styles.getPropertyValue('--bloom-tonemap')) || 0;
		const shadowFloor = parseFloat(styles.getPropertyValue('--bloom-shadow-floor')) || 0.38;

		// Layout matches the WGSL Uniforms struct: 4 scalars then 4 vec4s.
		const data = new Float32Array(20);
		data[0] = t;
		data[1] = noiseOp;
		data[2] = w;
		data[3] = h;
		data[4] = peak[0];
		data[5] = peak[1];
		data[6] = peak[2];
		data[7] = shadowFloor;
		data[8] = mid[0];
		data[9] = mid[1];
		data[10] = mid[2];
		data[11] = 1.0;
		data[12] = deep[0];
		data[13] = deep[1];
		data[14] = deep[2];
		data[15] = 1.0;
		data[16] = ink[0];
		data[17] = ink[1];
		data[18] = ink[2];
		data[19] = tonemap;
		gpu.device.queue.writeBuffer(gpu.uniformBuffer, 0, data);

		try {
			const view = gpu.ctx.getCurrentTexture().createView();
			const encoder = gpu.device.createCommandEncoder();
			const pass = encoder.beginRenderPass({
				colorAttachments: [
					{
						view,
						clearValue: { r: 0, g: 0, b: 0, a: 1 },
						loadOp: 'clear',
						storeOp: 'store'
					}
				]
			});
			pass.setPipeline(gpu.pipeline);
			pass.setBindGroup(0, gpu.bindGroup);
			pass.draw(3);
			pass.end();
			gpu.device.queue.submit([encoder.finish()]);
		} catch {
			/* swallow transient texture errors during resize */
		}

		raf = requestAnimationFrame(tick);
	}

	onMount(() => {
		if (!browser) return;

		isMobile = window.matchMedia?.('(hover: none) and (pointer: coarse)').matches ?? false;
		idleTargetHz = isMobile ? 8 : 60;

		// Respect prefers-reduced-motion: show the static CSS-gradient fallback and
		// never start the rAF loop (skip WebGPU entirely).
		const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
		if (reducedMotion) {
			status = 'unsupported';
			showFallback = true;
			return;
		}

		resizeCanvas();
		initWebGPU();

		// Hold pure black for 500ms before revealing anything — avoids the initial
		// flash of the CSS fallback under the WebGPU canvas.
		const fallbackTimer = window.setTimeout(() => {
			showFallback = true;
		}, 500);

		const ro = new ResizeObserver(() => resizeCanvas());
		if (canvas) ro.observe(canvas);

		// cca toggles dark mode via `:root.dark`. Nudge a redraw when that class
		// changes so the shader re-reads the --bloom-* vars on the next frame
		// (replaces ogis-web's mode-watcher $effect).
		const mo = new MutationObserver(() => {
			frameCount = framesPerRender;
		});
		mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

		return () => {
			window.clearTimeout(fallbackTimer);
			ro.disconnect();
			mo.disconnect();
			if (raf !== undefined) cancelAnimationFrame(raf);
		};
	});
</script>

<div class={['isolate bg-bloom-ink', className]}>
	<div
		class="bloom-bl absolute inset-0 transition-opacity duration-700"
		class:opacity-0={!showFallback || status === 'ready'}
	></div>
	<canvas
		bind:this={canvas}
		class="absolute inset-0 block h-full w-full transition-opacity duration-500"
		class:opacity-0={status !== 'ready'}
	></canvas>
</div>

<style>
	.bloom-bl {
		background:
			/* Focal hot spot — bright in dark mode, deepest warm on paper in light. */
			radial-gradient(ellipse 18% 14% at 30% 72%, var(--bloom-highlight) 0%, transparent 65%),
			/* Mid fold — secondary brightness lobe */
				radial-gradient(
					ellipse 40% 35% at 36% 70%,
					var(--bloom-peak) 0%,
					var(--bloom-peak) 30%,
					transparent 70%
				),
			/* Off-screen warm anchor bleeding in from the lower-right */
				radial-gradient(
					ellipse 60% 50% at 108% 92%,
					var(--bloom-peak) 0%,
					var(--bloom-mid) 28%,
					transparent 78%
				),
			/* Main bottom-left bloom — bedrock fading into ink baseline */
				radial-gradient(
					ellipse 95% 75% at 22% 90%,
					var(--bloom-peak) 0%,
					var(--bloom-mid) 22%,
					var(--bloom-deep) 46%,
					var(--bloom-deep) 70%,
					var(--bloom-ink) 100%
				);
		position: relative;
		isolation: isolate;
	}
</style>
