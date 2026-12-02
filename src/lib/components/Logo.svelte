<script lang="ts">
	// The mark: a terminal prompt in a dark tile, plus the wordmark. Shared by the
	// nav and the footer.
	let { class: className = '' }: { class?: string } = $props();
</script>

<span class="flex items-center gap-2.5 {className}">
	<!-- Same drawing as static/favicon.svg, so the tab icon and the logo match. -->
	<svg
		viewBox="0 0 64 64"
		aria-hidden="true"
		class="size-8 shrink-0 transition-transform duration-300 group-hover:-rotate-6"
	>
		<rect width="64" height="64" rx="14" fill="#1e1e2e" />
		<rect x="1" y="1" width="62" height="62" rx="13" fill="none" stroke="#45475a" stroke-width="2" />
		<path
			d="M16 20l13 12-13 12"
			fill="none"
			stroke="#a6e3a1"
			stroke-width="7"
			stroke-linecap="round"
			stroke-linejoin="round"
		/>
		<rect x="33" y="40" width="17" height="7" rx="2" fill="#cba6f7" />
	</svg>
	<span class="font-display text-[14px] font-bold tracking-[-0.01em] text-ink lowercase">
		rohan<span class="text-ctp-mauve">.dev</span>
	</span>
</span>
