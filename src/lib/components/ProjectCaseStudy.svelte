<script lang="ts">
	import type { Project } from '$lib/data';
	import ArrowLink from '$lib/components/ArrowLink.svelte';
	import BrowserFrame from '$lib/components/BrowserFrame.svelte';
	import ProductHuntBadge from '$lib/components/ProductHuntBadge.svelte';
	import { dot, type Tone } from '$lib/pop';

	// Case study card used in the projects-page grid. Sized to work three-up on
	// large screens, so it stays flexible rather than assuming full width.
	let { project, tone = 'blue' }: { project: Project; tone?: Tone } = $props();

	// Rendered as a definition list: these are three facts about one thing, and
	// the mono keys give the card a technical register the prose above does not.
	let facts = $derived([
		{ key: 'role', value: project.role },
		{ key: 'stack', value: project.stack },
		{ key: 'industry', value: project.industry }
	]);
</script>

<article class="card card-interactive group flex h-full flex-col p-3">
	<BrowserFrame
		src={project.image}
		alt={`${project.name} website screenshot`}
		url={project.url}
		placeholder={project.placeholderLg}
	/>

	<div class="flex flex-1 flex-col px-3 pt-5 pb-3">
		<span class="label flex items-center gap-2">
			<span aria-hidden="true" class="size-2 rounded-full {dot[tone]}"></span>
			{project.tag}
		</span>
		<h2 class="mt-3 text-[19px] tracking-heading text-ink">{project.name}</h2>
		<p class="mt-2 text-[14.5px] leading-[1.65] text-muted">{project.summary}</p>

		<dl class="mt-5 flex flex-col gap-2.5 rounded-[10px] bg-bg-subtle p-4 font-mono text-[12.5px]">
			{#each facts as fact (fact.key)}
				<div class="grid grid-cols-[76px_1fr] items-baseline gap-3">
					<dt class="text-ctp-mauve">{fact.key}:</dt>
					<dd class="leading-[1.5] text-body">{fact.value}</dd>
				</div>
			{/each}
		</dl>

		<div class="mt-auto flex flex-wrap items-center gap-4 pt-6">
			<ArrowLink href={project.url} label="Visit site" external />
			{#if project.productHunt}
				<ProductHuntBadge badge={project.productHunt} />
			{/if}
		</div>
	</div>
</article>
