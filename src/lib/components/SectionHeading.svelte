<script lang="ts">
	import type { Snippet } from 'svelte';
	import SectionMark from '$lib/components/SectionMark.svelte';
	import type { Tone } from '$lib/pop';

	// In-page <h2>. Centred by default, the way every section on the home page
	// opens: an optional icon mark, small spaced caps, then the chunky title.
	// `accent` is a trailing part of the title shown in the section's hue.
	let {
		eyebrow,
		icon,
		tone = 'blue',
		title,
		accent,
		lead,
		align = 'center',
		line = true,
		size = 'md',
		class: className = '',
		action
	}: {
		eyebrow?: string;
		icon?: string;
		tone?: Tone;
		title: string;
		accent?: string;
		lead?: string;
		align?: 'center' | 'left';
		line?: boolean;
		size?: 'sm' | 'md';
		class?: string;
		action?: Snippet;
	} = $props();

	const titleSizes = {
		sm: 'text-[clamp(20px,2.4vw,26px)]',
		md: 'text-[clamp(26px,3.8vw,42px)]'
	};

	const accentText: Record<Tone, string> = {
		blue: 'text-ctp-blue',
		mauve: 'text-ctp-mauve',
		peach: 'text-ctp-peach',
		green: 'text-ctp-green',
		pink: 'text-ctp-pink',
		teal: 'text-ctp-teal',
		yellow: 'text-ctp-yellow',
		sky: 'text-ctp-sky'
	};
</script>

<div
	class="flex flex-col gap-6 {align === 'center'
		? 'items-center text-center'
		: 'items-start'} {className}"
>
	{#if icon && align === 'center'}
		<SectionMark {icon} {tone} {line} />
	{/if}

	<div class="max-w-[720px] {align === 'center' ? 'mx-auto' : ''}">
		{#if eyebrow}
			<span class="kicker">{eyebrow}</span>
		{/if}

		<h2 class="display {titleSizes[size]} {eyebrow ? 'mt-3' : ''}">
			{title}
			{#if accent}<span class={accentText[tone]}>{accent}</span>{/if}
		</h2>

		{#if lead}
			<p class="mt-5 text-[16.5px] leading-[1.65] text-muted">{lead}</p>
		{/if}
	</div>

	{@render action?.()}
</div>
