<script lang="ts">
	import {
		icons,
		openSourceProjects,
		projects,
		pricingTiers,
		services,
		toolGroups,
		wallpaperPacks
	} from '$lib/data';
	import { storeName } from '$lib/site';
	import ArrowLink from '$lib/components/ArrowLink.svelte';
	import CtaBand from '$lib/components/CtaBand.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import OpenSourceCard from '$lib/components/OpenSourceCard.svelte';
	import PricingCard from '$lib/components/PricingCard.svelte';
	import ProjectCard from '$lib/components/ProjectCard.svelte';
	import Section from '$lib/components/Section.svelte';
	import ServiceCard from '$lib/components/ServiceCard.svelte';
	import SectionHeading from '$lib/components/SectionHeading.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { dot, toneAt } from '$lib/pop';

	// One vertical rhythm for every section on the page.
	const sectionPadding = 'pb-[clamp(72px,9vw,112px)]';
</script>

<Seo
	title="Rohan Kewalramani | Freelance WordPress Developer & Full-Stack Web Developer"
	description="Freelance WordPress developer and full-stack engineer based in New Jersey. I build fast, custom WordPress, Shopify, and Squarespace sites plus Svelte/Node full-stack apps for founders and small teams."
	path="/"
/>

<Hero />

<Section class={sectionPadding}>
	<SectionHeading
		icon={icons.folder}
		tone="blue"
		eyebrow="Selected work"
		title="Recent"
		accent="projects"
		lead="Client platforms and a product I built solo, end to end."
		class="mb-12"
	>
		{#snippet action()}
			<ArrowLink href="/projects" label="See all work" />
		{/snippet}
	</SectionHeading>

	<div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
		{#each projects as project, i (project.slug)}
			<ProjectCard {project} tone={toneAt(i)} />
		{/each}
	</div>
</Section>

<Section class={sectionPadding}>
	<SectionHeading
		icon={icons.terminal}
		tone="mauve"
		eyebrow="Services"
		title="How I can"
		accent="help"
		lead="Most of this work starts as a business problem rather than a spec. Here's what I take on, and what each one is meant to do for you. If yours doesn't land neatly in one of these, it's still worth an email."
		class="mb-12"
	/>

	<div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
		{#each services as service, i (service.title)}
			<ServiceCard {service} tone={toneAt(i)} />
		{/each}
	</div>

	<!-- The stack, as a compact strip of groups. -->
	<div class="card mt-5 p-6">
		<span class="kicker">What I build with</span>
		<dl class="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-5">
			{#each toolGroups as group, i (group.label)}
				<div>
					<dt class="flex items-center gap-2 text-[13px] text-muted">
						<span aria-hidden="true" class="size-2 rounded-full {dot[toneAt(i)]}"></span>
						{group.label}
					</dt>
					<dd class="mt-2.5 flex flex-wrap gap-1.5">
						{#each group.items as item (item)}
							<span class="chip bg-bg-subtle font-mono text-[12px]">{item}</span>
						{/each}
					</dd>
				</div>
			{/each}
		</dl>
	</div>
</Section>

<Section class={sectionPadding}>
	<SectionHeading
		icon={icons.branch}
		tone="green"
		eyebrow="Open source"
		title="Tools I build"
		accent="for myself"
		lead="Smaller tools I've written to scratch my own itch, and released for anyone else who has it too."
		class="mb-12"
	/>

	<div class="grid gap-5 sm:grid-cols-2">
		{#each openSourceProjects as project (project.slug)}
			<OpenSourceCard {project} />
		{/each}
	</div>
</Section>

<Section class={sectionPadding}>
	<SectionHeading
		icon={icons.tag}
		tone="peach"
		eyebrow="Freelance work"
		title="What it"
		accent="costs"
		lead="Every project is quoted properly once I know the scope, but here's the honest starting point, so you know whether we're in the same ballpark before you email me."
		class="mb-12"
	/>

	<div class="mx-auto grid max-w-[880px] gap-5 sm:grid-cols-2">
		{#each pricingTiers as tier (tier.name)}
			<PricingCard {tier} />
		{/each}
	</div>

	<div class="mt-8 flex flex-col items-center gap-4 text-center">
		<p class="max-w-[560px] text-[14px] leading-[1.65] text-muted">
			Not sure which one you need? Send me what you're trying to build and I'll tell you straight,
			including if it's smaller than you think.
		</p>
		<!-- Pricing is where the "but how does this actually work" questions start,
		     so the FAQ is linked from here rather than only from the nav. -->
		<ArrowLink href="/faq" label="Read the FAQ" />
	</div>
</Section>

<!-- The wallpaper store is a side project, so on the home page it is one quiet
     row rather than a shop window. -->
<Section class="pb-[clamp(48px,6vw,72px)]">
	<a
		href="/wallpapers"
		class="card card-interactive group mx-auto flex max-w-[880px] flex-col items-center gap-5 p-4 sm:flex-row"
	>
		<div class="flex shrink-0 -space-x-6">
			{#each wallpaperPacks as pack, i (pack.slug)}
				<img
					src={pack.image}
					alt=""
					loading="lazy"
					class="h-16 w-26 rounded-[8px] border-2 border-surface object-cover shadow-card {i % 2
						? 'rotate-3'
						: '-rotate-3'} transition-transform duration-300 group-hover:rotate-0"
				/>
			{/each}
		</div>
		<div class="min-w-0 flex-1 text-center sm:text-left">
			<span class="kicker">On the side</span>
			<p class="mt-1 text-[15px] text-ink">
				I also design wallpapers for phone and desktop at <span class="font-semibold"
					>{storeName}</span
				>.
			</p>
		</div>
		<span class="shrink-0 pr-2 text-[13.5px] font-semibold text-accent">
			Take a look
			<span aria-hidden="true" class="inline-block transition-transform group-hover:translate-x-1"
				>→</span
			>
		</span>
	</a>
</Section>

<Section class="pb-[clamp(72px,9vw,120px)]">
	<CtaBand heading="Got a project worth" accent="building well?" large />
</Section>
