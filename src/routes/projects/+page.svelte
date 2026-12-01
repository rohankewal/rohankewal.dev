<script lang="ts">
	import { icons, openSourceProjects, projects } from '$lib/data';
	import CtaBand from '$lib/components/CtaBand.svelte';
	import OpenSourceCard from '$lib/components/OpenSourceCard.svelte';
	import PageHeader from '$lib/components/PageHeader.svelte';
	import ProjectCaseStudy from '$lib/components/ProjectCaseStudy.svelte';
	import Section from '$lib/components/Section.svelte';
	import SectionHeading from '$lib/components/SectionHeading.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { toneAt } from '$lib/pop';
</script>

<Seo
	title="Freelance WordPress & Full-Stack Projects | Rohan Kewalramani"
	description="Case studies of freelance WordPress development and full-stack Svelte/Node builds, including GP Automate (medtech WordPress site), Premier Medical Centre (NHS GP practice site) and Runway (a SaaS product built solo)."
	path="/projects"
/>

<Section class="animate-fade-up pt-[clamp(48px,7vh,80px)] pb-[clamp(64px,8vw,96px)]">
	<PageHeader
		eyebrow="Freelance work"
		title="Selected"
		accent="projects"
		lead="A mix of client platforms and full-stack builds — from freelance WordPress work to a SaaS product I built solo end to end."
		class="mb-12"
	/>

	<div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
		{#each projects as project, i (project.slug)}
			<ProjectCaseStudy {project} tone={toneAt(i)} />
		{/each}
	</div>
</Section>

<section>
	<Section element="div" class="pb-[clamp(64px,8vw,104px)]">
		<SectionHeading
			icon={icons.branch}
			tone="green"
			eyebrow="Open source"
			title="Things I build"
			accent="for myself"
			lead="Smaller tools I've written to scratch my own itch, and released for anyone else who has it too."
			class="mb-11"
		/>

		<div class="grid gap-5 sm:grid-cols-2">
			{#each openSourceProjects as project (project.slug)}
				<OpenSourceCard {project} />
			{/each}
		</div>
	</Section>
</section>

<Section class="pb-[clamp(72px,9vw,120px)]">
	<CtaBand heading="Want to be the"
		accent="next one?" buttonLabel="Start a project" />
</Section>
