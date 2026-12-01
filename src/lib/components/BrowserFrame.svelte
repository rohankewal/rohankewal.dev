<script lang="ts">
	// A screenshot inside a minimal browser chrome: three dots and the site's
	// address. Makes a grid of project shots read as live sites.
	let {
		src,
		alt,
		url,
		placeholder = '',
		zoom = true
	}: { src?: string; alt: string; url?: string; placeholder?: string; zoom?: boolean } = $props();

	let host = $derived(url ? url.replace(/^https?:\/\//, '').replace(/\/.*$/, '') : '');
</script>

<div class="overflow-hidden rounded-[10px] border border-line bg-bg-subtle">
	<div class="flex items-center gap-3 border-b border-line px-3 py-2">
		<div aria-hidden="true" class="flex gap-1.5">
			<span class="size-2 rounded-full bg-ctp-red/70"></span>
			<span class="size-2 rounded-full bg-ctp-yellow/70"></span>
			<span class="size-2 rounded-full bg-ctp-green/70"></span>
		</div>
		{#if host}
			<span
				class="min-w-0 flex-1 truncate rounded-[6px] bg-surface px-2.5 py-0.5 text-center font-mono text-[11px] text-faint"
			>
				{host}
			</span>
		{/if}
	</div>
	<div class="aspect-[16/10] overflow-hidden">
		{#if src}
			<img
				{src}
				{alt}
				loading="lazy"
				class="size-full object-cover object-top transition-transform duration-500 {zoom
					? 'group-hover:scale-[1.04]'
					: ''}"
			/>
		{:else}
			<div class="flex size-full items-center justify-center">
				<span class="label">{placeholder}</span>
			</div>
		{/if}
	</div>
</div>
