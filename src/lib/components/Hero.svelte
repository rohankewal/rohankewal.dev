<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	import CodeWindow from '$lib/components/CodeWindow.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import Section from '$lib/components/Section.svelte';
	import { icons } from '$lib/data';
	import { tile, type Tone } from '$lib/pop';
	import { availability, location, replyTime } from '$lib/site';

	const perks: { icon: string; tone: Tone; label: string }[] = [
		{ icon: icons.globe, tone: 'blue', label: 'WordPress, Shopify & Squarespace' },
		{ icon: icons.code, tone: 'mauve', label: 'Svelte & Node.js apps' },
		{ icon: icons.sparkle, tone: 'peach', label: 'AI workflows with Claude' }
	];
</script>

<Section class="relative isolate pt-[clamp(56px,10vh,104px)] pb-[clamp(56px,7vw,88px)] text-center">
	<!-- A soft glow behind the code window. Decorative. -->
	<div
		aria-hidden="true"
		class="pointer-events-none absolute inset-x-0 bottom-0 -z-10 mx-auto h-[420px] max-w-[900px] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--ctp-mauve)_22%,transparent),transparent)] blur-2xl"
	></div>

	<div class="animate-fade-up">
		<div class="flex flex-wrap items-center justify-center gap-2">
			<span class="chip">
				<span aria-hidden="true" class="animate-pulse-dot size-2 rounded-full bg-ctp-green"></span>
				{availability}
			</span>
			<span class="chip">{location}</span>
		</div>

		<p class="kicker mt-8">Rohan Kewalramani · Freelance developer</p>

		<h1 class="display mx-auto mt-4 max-w-[980px] text-[clamp(34px,6.4vw,76px)] leading-[1.02]">
			I build fast sites &amp; full stack <span class="text-ctp-blue">apps</span>
		</h1>

		<p class="mx-auto mt-7 max-w-[640px] text-[clamp(16px,1.6vw,18px)] leading-[1.65] text-muted">
			Custom sites and full stack products for founders and small teams, with the design and SEO to
			back them up.
		</p>

		<div class="mt-9 flex flex-wrap items-center justify-center gap-3">
			<Button href="/contact" label="Start a project" size="lg" arrow />
			<Button href="/projects" label="See my work" variant="secondary" size="lg" />
		</div>

		<ul class="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
			{#each perks as perk (perk.label)}
				<li class="flex items-center gap-2 text-[13.5px] text-muted">
					<span class="flex size-6 items-center justify-center rounded-[7px] {tile[perk.tone]}">
						<Icon path={perk.icon} class="size-[14px]" />
					</span>
					{perk.label}
				</li>
			{/each}
		</ul>
	</div>

	<div class="animate-fade-up mx-auto mt-16 max-w-[880px] [animation-delay:120ms]">
		<CodeWindow />
		<p class="mt-5 text-[13px] text-faint">{replyTime}</p>
	</div>
</Section>
