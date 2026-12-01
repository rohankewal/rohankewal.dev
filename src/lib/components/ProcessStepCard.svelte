<script lang="ts">
	import type { ProcessStep } from '$lib/data';
	import { tile, type Tone } from '$lib/pop';

	let { step, tone = 'blue' }: { step: ProcessStep; tone?: Tone } = $props();
</script>

<div class="card h-full p-6">
	<span
		class="flex size-10 items-center justify-center rounded-[10px] font-mono text-[14px] font-bold {tile[
			tone
		]}"
	>
		{step.n}
	</span>
	<h3 class="display mt-5 text-[17px]">{step.title}</h3>
	<p class="mt-2.5 text-[14.5px] leading-[1.6] text-muted">{step.desc}</p>
</div>
