<script lang="ts">
	import type { Service } from '$lib/data';
	import Icon from '$lib/components/Icon.svelte';
	import { tile, type Tone } from '$lib/pop';

	let { service, tone = 'blue' }: { service: Service; tone?: Tone } = $props();
</script>

<div class="card card-interactive group h-full p-6">
	<div class="flex items-center gap-3">
		<span
			class="flex size-9 shrink-0 items-center justify-center rounded-[10px] transition-transform duration-300 group-hover:-rotate-6 {tile[
				tone
			]}"
		>
			<Icon path={service.icon} />
		</span>
		<h3 class="text-[16.5px] leading-[1.25] tracking-heading text-ink">{service.title}</h3>
	</div>
	<p class="mt-4 text-[14.5px] leading-[1.65] text-muted">{service.desc}</p>
</div>
