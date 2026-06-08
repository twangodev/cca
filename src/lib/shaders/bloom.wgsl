struct Uniforms {
  time: f32,
  noise_op: f32,
  res_x: f32,
  res_y: f32,
  peak: vec4<f32>, // .a = shadow floor (0..1; 1 disables crease darkening)
  mid: vec4<f32>,
  deep: vec4<f32>,
  ink: vec4<f32>, // .a = tonemap strength (0..1)
};
@group(0) @binding(0) var<uniform> u: Uniforms;

@vertex
fn vs_main(@builtin(vertex_index) i: u32) -> @builtin(position) vec4<f32> {
  var pos = array<vec2<f32>, 3>(
    vec2<f32>(-1.0, -1.0),
    vec2<f32>( 3.0, -1.0),
    vec2<f32>(-1.0,  3.0)
  );
  return vec4<f32>(pos[i], 0.0, 1.0);
}

fn hash21(p: vec2<f32>) -> f32 {
  var p3 = fract(vec3<f32>(p.x, p.y, p.x) * 0.1031);
  p3 = p3 + dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

fn noise2d(p: vec2<f32>) -> f32 {
  let i = floor(p);
  let f = fract(p);
  let a = hash21(i);
  let b = hash21(i + vec2<f32>(1.0, 0.0));
  let c = hash21(i + vec2<f32>(0.0, 1.0));
  let d = hash21(i + vec2<f32>(1.0, 1.0));
  let uu = f * f * (3.0 - 2.0 * f);
  return mix(a, b, uu.x) + (c - a) * uu.y * (1.0 - uu.x) + (d - b) * uu.x * uu.y;
}

fn fbm(p_in: vec2<f32>) -> f32 {
  var v: f32 = 0.0;
  var a: f32 = 0.5;
  var p = p_in;
  for (var i: i32 = 0; i < 5; i = i + 1) {
    v = v + a * noise2d(p);
    p = p * 2.0;
    a = a * 0.5;
  }
  return v;
}

fn height(p: vec2<f32>, t: f32) -> f32 {
  let dir = vec2<f32>(0.906, 0.423);
  let perp = vec2<f32>(-dir.y, dir.x);
  let alongCoord = dot(p, dir);
  let perpCoord = dot(p, perp);

  let warp = sin(perpCoord * 1.0 + t * 0.30) * 0.95
           + sin(perpCoord * 2.4 - t * 0.42) * 0.48
           + cos(perpCoord * 0.5 + t * 0.18) * 0.32
           + sin(perpCoord * 4.6 + t * 0.55) * 0.20;

  return sin((alongCoord + warp) * 1.8 + t * 0.32);
}

@fragment
fn fs_main(@builtin(position) fragCoord: vec4<f32>) -> @location(0) vec4<f32> {
  let res = vec2<f32>(u.res_x, u.res_y);
  let uv = fragCoord.xy / res;
  let t = u.time * 0.06;

  let aspect = res.x / res.y;
  var p = vec2<f32>(uv.x * aspect, uv.y);

  let warpX = sin(p.x * 1.2 + t * 0.32) * 0.30
            + sin(p.y * 1.7 - t * 0.28) * 0.22;
  let warpY = cos(p.x * 1.0 - t * 0.40) * 0.26
            + cos(p.y * 1.5 + t * 0.50) * 0.18;
  let pw = p + vec2<f32>(warpX, warpY);

  let h = height(pw, t);
  let surface = clamp(h * 0.5 + 0.5, 0.0, 1.0);

  // Bias the surface toward darker values. pow with exponent > 1 pulls
  // mids down while leaving the rare 1.0 peaks intact, so highlights
  // become uncommon events rather than the default tone.
  let surfaceBias = pow(surface, 1.5);

  let eps = 0.04;
  let hx = height(pw + vec2<f32>(eps, 0.0), t) - h;
  let hy = height(pw + vec2<f32>(0.0, eps), t) - h;
  let lightDir = normalize(vec2<f32>(-0.55, -0.85));
  let lit = clamp(dot(normalize(vec2<f32>(-hx, -hy) + vec2<f32>(0.001)), lightDir) * 0.5 + 0.5, 0.0, 1.0);

  let peak = u.peak.rgb;
  let mid = u.mid.rgb;
  let deep = u.deep.rgb;
  let inkBase = u.ink.rgb;
  let shadowFloor = u.peak.a;
  let tonemap = u.ink.a;

  var base = inkBase;
  base = mix(base, deep, smoothstep(0.12, 0.42, surfaceBias));
  base = mix(base, mid,  smoothstep(0.42, 0.72, surfaceBias));
  base = mix(base, peak, smoothstep(0.84, 0.97, surfaceBias));

  let shadow = mix(shadowFloor, 1.0, lit);
  let highlight = pow(lit, 5.0) * 0.16;
  var col = base * shadow + peak * highlight * surfaceBias;

  let peakMask = smoothstep(0.92, 0.995, surfaceBias) * pow(lit, 7.0);
  col = col + peak * peakMask * 0.11;

  let brCenter = vec2<f32>(aspect + 0.28, 1.22);
  let brDist = distance(p, brCenter);
  col = col + mid * exp(-brDist * 0.9) * 0.32;
  col = col + mid * exp(-brDist * 2.4) * 0.24;

  let grainSeed = fragCoord.xy + vec2<f32>(u.time * 47.0, u.time * 31.0);
  let grain = (hash21(grainSeed) - 0.5) * u.noise_op * 0.35;
  col = col + vec3<f32>(grain);

  // Reinhard compression is needed for the additive glow-on-black look
  // (lots of bright additive terms) but crushes a cream baseline to gray.
  // Skip it when the palette wants linear output.
  let toned = vec3<f32>(1.0) - exp(-col * 0.95);
  col = mix(col, toned, tonemap);

  return vec4<f32>(clamp(col, vec3<f32>(0.0), vec3<f32>(1.0)), 1.0);
}
