<script lang="ts">
	import Icon from '$lib/components/Icon.svelte';
	import { tile, type Tone } from '$lib/pop';

	// The joint between two sections: a dotted line dropping into a small icon
	// tile. Purely decorative, the heading below carries the meaning.
	let { icon, tone = 'blue', line = true }: { icon: string; tone?: Tone; line?: boolean } =
		$props();
</script>

<div aria-hidden="true" class="flex flex-col items-center">
	{#if line}
		<span class="h-16 w-0 border-l-2 border-dotted border-line-strong"></span>
	{/if}
	<span
		class="mt-3 flex size-9 items-center justify-center rounded-[10px] ring-1 ring-line {tile[tone]}"
	>
		<Icon path={icon} class="size-[17px]" />
	</span>
</div>
