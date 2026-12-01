<script lang="ts">
	import type { PricingTier } from '$lib/data';
	import Button from '$lib/components/Button.svelte';

	let { tier }: { tier: PricingTier } = $props();
</script>

<div
	class="card relative flex flex-col p-7 {tier.featured
		? 'border-ctp-blue/50 shadow-card-hover ring-1 ring-ctp-blue/30'
		: ''}"
>
	<div class="flex items-center justify-between gap-4">
		<h3 class="flex items-center gap-2 text-[15px] tracking-heading text-ink">
			<span
				aria-hidden="true"
				class="size-2 rounded-full {tier.featured ? 'bg-ctp-blue' : 'bg-ctp-green'}"
			></span>
			{tier.name}
		</h3>
		{#if tier.featured}
			<span class="rounded-[7px] bg-ctp-blue/12 px-2.5 py-1 text-[12px] font-semibold text-ink">
				Most common
			</span>
		{/if}
	</div>

	<div class="mt-5 flex items-baseline gap-2">
		<span class="display text-[clamp(34px,4.2vw,46px)] leading-none">
			{tier.price}
		</span>
		<span class="text-[13.5px] text-faint">/ {tier.timeline}</span>
	</div>

	<p class="mt-4 text-[14.5px] leading-[1.65] text-muted">{tier.tagline}</p>

	<ul class="mt-6 flex flex-col gap-3 border-t border-line pt-6 pb-8">
		{#each tier.features as feature (feature)}
			<li class="flex gap-2.5 text-[14.5px] leading-[1.5] text-body">
				<span
					aria-hidden="true"
					class="mt-0.5 flex size-[18px] shrink-0 items-center justify-center rounded-[5px] bg-ctp-green/15 text-ctp-green"
				>
					<svg
						class="size-[12px]"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="3"
						stroke-linecap="round"
						stroke-linejoin="round"
					>
						<path d="M5 12.5l4.5 4.5L19 7" />
					</svg>
				</span>
				<span>{feature}</span>
			</li>
		{/each}
	</ul>

	<!-- `mt-auto` so both tiers' buttons sit on the same line even though one
	     lists more features than the other. -->
	<Button
		href="/contact"
		label={tier.cta}
		variant={tier.featured ? 'primary' : 'secondary'}
		arrow
		class="mt-auto w-full justify-center"
	/>
</div>
