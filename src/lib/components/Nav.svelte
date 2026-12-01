<script lang="ts">
	import { page } from '$app/state';
	import { navItems } from '$lib/nav';
	import Logo from '$lib/components/Logo.svelte';
	import ThemeToggle from '$lib/components/ThemeToggle.svelte';

	let menuOpen = $state(false);

	// Prefix match on everything but the home link, so a future child route
	// (`/projects/some-case-study`) still lights up its parent.
	function isActive(href: string) {
		return href === '/' ? page.url.pathname === '/' : page.url.pathname.startsWith(href);
	}
</script>

<svelte:window
	onkeydown={(event) => {
		if (event.key === 'Escape') menuOpen = false;
	}}
/>

<header class="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-xl backdrop-saturate-150">
	<nav
		aria-label="Main"
		class="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-4 px-[clamp(20px,5vw,56px)]"
	>
		<a href="/" onclick={() => (menuOpen = false)} aria-label="Rohan Kewalramani, home" class="group">
			<Logo />
		</a>

		<!-- Tabs sit in a recessed track, like a segmented control. -->
		<div class="hidden items-center gap-0.5 rounded-[12px] border border-line bg-bg-subtle p-1 md:flex">
			{#each navItems as item (item.href)}
				<a
					href={item.href}
					aria-current={isActive(item.href) ? 'page' : undefined}
					class="rounded-[8px] px-3 py-1.5 text-[13.5px] font-medium transition-colors duration-150 {isActive(
						item.href
					)
						? 'bg-surface text-ink shadow-card'
						: 'text-muted hover:text-ink'}"
				>
					{item.label}
				</a>
			{/each}
		</div>

		<div class="flex items-center gap-1.5">
			<ThemeToggle />

			<a
				href="/contact"
				class="hidden rounded-[10px] bg-accent px-4 py-2 text-[13.5px] font-semibold text-on-accent transition-[filter,transform] duration-150 hover:-translate-y-px hover:brightness-110 md:block"
			>
				Hire me
			</a>

			<button
				type="button"
				aria-label={menuOpen ? 'Close menu' : 'Open menu'}
				aria-expanded={menuOpen}
				onclick={() => (menuOpen = !menuOpen)}
				class="flex size-9 items-center justify-center rounded-field text-ink transition-colors duration-150 hover:bg-bg-subtle md:hidden"
			>
				<svg
					class="size-[18px]"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="1.9"
					stroke-linecap="round"
					aria-hidden="true"
				>
					{#if menuOpen}
						<path d="M6 6l12 12M18 6 6 18" />
					{:else}
						<path d="M4 8h16M4 16h16" />
					{/if}
				</svg>
			</button>
		</div>
	</nav>

	{#if menuOpen}
		<div class="border-t border-line bg-bg px-[clamp(20px,5vw,56px)] pt-2 pb-5 md:hidden">
			{#each navItems as item (item.href)}
				<a
					href={item.href}
					onclick={() => (menuOpen = false)}
					aria-current={isActive(item.href) ? 'page' : undefined}
					class="flex items-center gap-3 border-b border-line py-3 text-[15px] last:border-b-0 {isActive(
						item.href
					)
						? 'font-semibold text-ink'
						: 'text-muted'}"
				>
					<span aria-hidden="true" class="font-mono text-[12px] text-ctp-mauve">
						{isActive(item.href) ? '❯' : ' '}
					</span>
					{item.label}
				</a>
			{/each}

			<a
				href="/contact"
				onclick={() => (menuOpen = false)}
				class="mt-4 block rounded-field bg-accent py-2.5 text-center text-[14px] font-semibold text-on-accent"
			>
				Hire me
			</a>
		</div>
	{/if}
</header>
