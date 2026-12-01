<script lang="ts">
	import { dot, type Tone } from '$lib/pop';

	let {
		label,
		value,
		href,
		tone = 'blue'
	}: { label: string; value: string; href: string; tone?: Tone } = $props();
</script>

<a
	{href}
	target="_blank"
	rel="noreferrer"
	class="card card-interactive group flex items-center justify-between gap-4 px-5 py-4"
>
	<span class="min-w-0">
		<span class="label flex items-center gap-2">
			<span aria-hidden="true" class="size-2 rounded-full {dot[tone]}"></span>
			{label}
		</span>
		<span class="mt-1.5 block truncate text-[14.5px] font-semibold text-ink">{value}</span>
	</span>

	<span
		aria-hidden="true"
		class="shrink-0 text-[14px] text-faint transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
	>
		↗
	</span>
</a>
