<script lang="ts">
	import type { Faq } from '$lib/data';

	// Built on native <details> rather than a JS accordion: it opens before
	// hydration, keyboard and screen reader behaviour comes for free, and the
	// answers stay in the DOM for search engines whether or not they are open.
	let { faq }: { faq: Faq } = $props();
</script>

<details class="card group mb-3 open:border-line-strong">
	<summary
		class="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 [&::-webkit-details-marker]:hidden"
	>
		<h3
			class="text-[16px] leading-[1.35] tracking-heading text-ink transition-colors duration-150 group-hover:text-accent"
		>
			{faq.q}
		</h3>

		<span
			class="flex size-8 shrink-0 items-center justify-center rounded-[9px] bg-ctp-blue/12 text-ctp-blue transition-transform duration-300 group-open:rotate-45"
		>
			<svg
				class="size-[15px]"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2.2"
				stroke-linecap="round"
				aria-hidden="true"
			>
				<path d="M12 5v14M5 12h14" />
			</svg>
		</span>
	</summary>

	<p class="max-w-[680px] px-6 pr-16 pb-6 text-[15px] leading-[1.7] text-muted">
		{faq.a}
	</p>
</details>
