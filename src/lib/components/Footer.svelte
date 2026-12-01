<script lang="ts">
	import Logo from '$lib/components/Logo.svelte';
	import { navItems } from '$lib/nav';
	import { availability, email, location, socialLinks, storeName, storeUrl } from '$lib/site';
</script>

<footer class="mt-auto border-t border-line bg-bg-subtle">
	<div class="mx-auto max-w-[1180px] px-[clamp(20px,5vw,56px)] py-14">
		<div class="grid gap-10 sm:grid-cols-[1.4fr_1fr_1fr]">
			<div class="max-w-[320px]">
				<Logo />
				<p class="mt-4 text-[14px] leading-[1.65] text-muted">
					Freelance web developer building sites and full stack products for founders and small
					teams.
				</p>
				<a
					href="mailto:{email}"
					class="link-underline mt-4 inline-block font-mono text-[13px] text-accent"
				>
					{email}
				</a>
			</div>

			<nav aria-label="Site" class="flex flex-col items-start gap-2.5">
				<span class="kicker mb-1">Site</span>
				{#each navItems as item (item.href)}
					<a href={item.href} class="text-[14px] text-muted transition-colors hover:text-ink">
						{item.label}
					</a>
				{/each}
			</nav>

			<nav aria-label="Elsewhere" class="flex flex-col items-start gap-2.5">
				<span class="kicker mb-1">Elsewhere</span>
				{#each socialLinks as link (link.url)}
					<a
						href={link.url}
						target="_blank"
						rel="noreferrer"
						class="text-[14px] text-muted transition-colors hover:text-ink"
					>
						{link.label} <span aria-hidden="true" class="text-faint">↗</span>
					</a>
				{/each}
				<a
					href={storeUrl}
					target="_blank"
					rel="noreferrer"
					class="text-[14px] text-muted transition-colors hover:text-ink"
				>
					{storeName} <span aria-hidden="true" class="text-faint">↗</span>
				</a>
			</nav>
		</div>

		<div
			class="mt-12 flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-t border-line pt-6 font-mono text-[12px] text-faint"
		>
			<span>© {new Date().getFullYear()} Rohan Kewalramani · {location}</span>
			<span class="flex items-center gap-2">
				<span aria-hidden="true" class="animate-pulse-dot size-2 rounded-full bg-ctp-green"></span>
				{availability}
			</span>
		</div>
	</div>
</footer>
