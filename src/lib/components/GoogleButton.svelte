<script lang="ts">
	import { Button } from './ui';
	import GoogleLogo from './GoogleLogo.svelte';

	interface Props {
		loading?: boolean;
		onclick?: () => void;
		label?: string;
		loadingLabel?: string;
	}

	let {
		loading = false,
		onclick,
		label = 'Continue with Google',
		loadingLabel = 'Redirecting…'
	}: Props = $props();
</script>

<Button
	type="button"
	variant="outline"
	size="lg"
	{onclick}
	disabled={loading}
	class="w-full gap-3 border-border bg-white py-2.5 font-semibold text-[#1a1916] shadow-sm hover:border-border hover:bg-[#f6f7f9] disabled:cursor-not-allowed disabled:opacity-60"
>
	<GoogleLogo class="h-5 w-5" />
	{loading ? loadingLabel : label}
</Button>
