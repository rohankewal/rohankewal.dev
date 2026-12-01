<script lang="ts">
	// Top-of-page heading: small caps, the chunky uppercase <h1>, a lead.
	// `accent` is a trailing part of the title shown in blue.
	let {
		eyebrow,
		title,
		accent,
		lead,
		size = 'md',
		class: className = ''
	}: {
		eyebrow?: string;
		title: string;
		accent?: string;
		lead?: string;
		size?: 'md' | 'lg';
		class?: string;
	} = $props();

	const titleSizes = {
		md: 'text-[clamp(32px,5.2vw,58px)]',
		lg: 'text-[clamp(34px,5.8vw,66px)]'
	};
</script>

<div class={className}>
	{#if eyebrow}
		<span class="kicker flex items-center gap-2">
			<span aria-hidden="true" class="font-mono text-ctp-mauve">~/</span>{eyebrow}
		</span>
	{/if}

	<h1 class="display {titleSizes[size]} leading-[1.02] {eyebrow ? 'mt-4' : ''}">
		{title}
		{#if accent}<span class="text-ctp-blue">{accent}</span>{/if}
	</h1>

	{#if lead}
		<p class="mt-6 max-w-[640px] text-[clamp(16.5px,1.6vw,18px)] leading-[1.65] text-muted">
			{lead}
		</p>
	{/if}
</div>
