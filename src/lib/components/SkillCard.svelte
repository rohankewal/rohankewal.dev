<script lang="ts">
	import type { SkillGroup } from '$lib/data';
	import Icon from '$lib/components/Icon.svelte';
	import { tile, type Tone } from '$lib/pop';

	let { group, tone = 'blue' }: { group: SkillGroup; tone?: Tone } = $props();
</script>

<div class="card card-interactive group flex h-full flex-col p-6">
	<div class="flex items-center gap-3">
		<span
			class="flex size-9 shrink-0 items-center justify-center rounded-[10px] transition-transform duration-300 group-hover:-rotate-6 {tile[
				tone
			]}"
		>
			<Icon path={group.icon} />
		</span>
		<h3 class="text-[16.5px] leading-[1.25] tracking-heading text-ink">{group.title}</h3>
	</div>
	<p class="mt-4 text-[14.5px] leading-[1.65] text-muted">{group.desc}</p>

	<!-- `mt-auto` so the tag rows line up across a row of cards whose copy runs to
	     different lengths. -->
	<div class="mt-auto flex flex-wrap gap-1.5 pt-6">
		{#each group.tags as tag (tag)}
			<span class="chip bg-bg-subtle font-mono text-[12px]">{tag}</span>
		{/each}
	</div>
</div>
