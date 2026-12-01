<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	import { replyTime } from '$lib/site';

	// The closing panel on most pages: a centred, recessed panel with one blue
	// action, and a prompt glyph instead of an illustration.
	//
	// Defaults point at the contact page, which is where all but one of these
	// send you. The wallpapers page overrides them to send you to the store.
	let {
		heading,
		accent,
		body = replyTime,
		href = '/contact',
		buttonLabel = "Let's talk",
		external = false,
		large = false
	}: {
		heading: string;
		accent?: string;
		body?: string;
		href?: string;
		buttonLabel?: string;
		external?: boolean;
		large?: boolean;
	} = $props();
</script>

<div
	class="relative isolate overflow-hidden rounded-[20px] border border-line bg-bg-subtle text-center {large
		? 'px-6 py-[clamp(48px,7vw,84px)]'
		: 'px-6 py-[clamp(40px,6vw,64px)]'}"
>
	<!-- Faint grid behind the panel. Decorative. -->
	<div
		aria-hidden="true"
		class="pointer-events-none absolute inset-0 -z-10 [background-image:linear-gradient(var(--c-border)_1px,transparent_1px),linear-gradient(90deg,var(--c-border)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(closest-side,black,transparent)] opacity-70"
	></div>

	<span
		aria-hidden="true"
		class="mx-auto flex size-11 items-center justify-center rounded-[12px] bg-term-bg font-mono text-[15px] font-bold text-[#a6e3a1] ring-1 ring-term-border"
	>
		&gt;_
	</span>

	<h2
		class="display mx-auto mt-6 max-w-[640px] {large
			? 'text-[clamp(28px,4.4vw,48px)]'
			: 'text-[clamp(24px,3.4vw,36px)]'}"
	>
		{heading}
		{#if accent}<span class="text-ctp-blue">{accent}</span>{/if}
	</h2>
	<p class="mx-auto mt-4 max-w-[480px] text-[15.5px] leading-[1.6] text-muted">{body}</p>

	<div class="mt-8 flex justify-center">
		<Button {href} label={buttonLabel} size="lg" {external} arrow />
	</div>
</div>
