<script lang="ts">
	import type { Project } from '$lib/data';
	import BrowserFrame from '$lib/components/BrowserFrame.svelte';
	import ProductHuntBadge from '$lib/components/ProductHuntBadge.svelte';
	import { dot, type Tone } from '$lib/pop';

	// Compact project card used in the "Selected work" grid on the home page.
	let { project, tone = 'blue' }: { project: Project; tone?: Tone } = $props();
</script>

<div class="relative">
	<a href="/projects" class="card card-interactive group flex h-full flex-col p-3">
		<BrowserFrame
			src={project.image}
			alt={`${project.name} website screenshot`}
			url={project.url}
			placeholder={project.placeholder}
		/>

		<div class="flex flex-1 flex-col px-3 pt-5 pb-3">
			<span class="label flex items-center gap-2">
				<span aria-hidden="true" class="size-2 rounded-full {dot[tone]}"></span>
				{project.tag}
			</span>
			<h3 class="mt-3 text-[18px] tracking-heading text-ink">{project.name}</h3>
			<p class="mt-2 text-[14.5px] leading-[1.65] text-muted">{project.summary}</p>

			<span
				class="mt-auto inline-flex items-center gap-1.5 pt-5 text-[13.5px] font-semibold text-accent"
			>
				Read the case study
				<span aria-hidden="true" class="transition-transform duration-200 group-hover:translate-x-1">
					→
				</span>
			</span>
		</div>
	</a>

	{#if project.productHunt}
		<ProductHuntBadge badge={project.productHunt} class="absolute top-14 right-6 z-10" />
	{/if}
</div>
