<script lang="ts">
	import type { OpenSourceProject } from '$lib/data';

	let { project }: { project: OpenSourceProject } = $props();

	// GitHub's own language colours, near enough.
	const languageDot: Record<string, string> = {
		Go: 'bg-[#00add8]',
		Python: 'bg-[#3572a5]',
		TypeScript: 'bg-[#3178c6]',
		JavaScript: 'bg-[#f1e05a]',
		Svelte: 'bg-[#ff3e00]',
		Rust: 'bg-[#dea584]'
	};
</script>

<a
	href={project.url}
	target="_blank"
	rel="noreferrer"
	class="card card-interactive group flex h-full flex-col p-3"
>
	<div class="flex aspect-[16/6] items-center justify-center overflow-hidden rounded-[10px] border border-term-border bg-term-bg p-5">
		<img
			src={project.image}
			alt={project.imageAlt}
			loading="lazy"
			class="max-h-full w-full rounded-[6px] object-contain transition-transform duration-500 group-hover:scale-[1.02]"
		/>
	</div>

	<div class="flex flex-1 flex-col px-3 pt-5 pb-3">
		<div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
			<h3 class="flex items-center gap-2 font-mono text-[14px] font-semibold break-all text-ink">
				<svg viewBox="0 0 16 16" class="size-4 shrink-0 fill-current text-muted" aria-hidden="true"
					><path
						d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.5 2.5 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.5 2.5 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.25.25 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z"
					/></svg
				>
				{project.name}
			</h3>
			<span class="flex shrink-0 items-center gap-1.5 text-[12.5px] text-muted">
				<span
					aria-hidden="true"
					class="size-2.5 rounded-full {languageDot[project.language] ?? 'bg-line-strong'}"
				></span>
				{project.language}
			</span>
		</div>

		<p class="mt-3 flex-1 text-[14.5px] leading-[1.65] text-muted">{project.summary}</p>

		<span class="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-accent">
			View on GitHub
			<span
				aria-hidden="true"
				class="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
			>
				↗
			</span>
		</span>
	</div>
</a>
