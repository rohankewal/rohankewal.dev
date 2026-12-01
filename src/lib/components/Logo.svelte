<script lang="ts">
	// The mark: a prompt glyph in a dark tile, plus the wordmark. Shared by the
	// nav and the footer.
	let { class: className = '' }: { class?: string } = $props();
</script>

<span class="flex items-center gap-2.5 {className}">
	<span
		aria-hidden="true"
		class="flex size-8 items-center justify-center rounded-[9px] bg-term-bg font-mono text-[13px] font-bold text-ctp-green ring-1 ring-term-border transition-transform duration-300 group-hover:-rotate-6"
	>
		&gt;_
	</span>
	<span class="font-display text-[14px] font-bold tracking-[-0.01em] text-ink lowercase">
		rohan<span class="text-ctp-mauve">.dev</span>
	</span>
</span>
