<script lang="ts">
	import ContactCard from '$lib/components/ContactCard.svelte';
	import ContactForm from '$lib/components/ContactForm.svelte';
	import PageHeader from '$lib/components/PageHeader.svelte';
	import Section from '$lib/components/Section.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { email, socialLinks } from '$lib/site';
	import { toneAt } from '$lib/pop';
</script>

<Seo
	title="Contact | Hire a Freelance WordPress & Full-Stack Developer"
	description="Get in touch with Rohan Kewalramani about freelance WordPress development, Shopify or Squarespace builds, or a full-stack Svelte/Node project."
	path="/contact"
/>

<Section class="animate-fade-up pt-[clamp(48px,7vh,80px)] pb-[clamp(72px,9vw,112px)]">
	<PageHeader
		eyebrow="Get in touch"
		title="Let's build"
		accent="something"
		lead="Tell me what you are building, roughly when you need it, and a budget range if you have one. That is enough for me to come back with something useful rather than more questions."
		size="lg"
		class="mb-14"
	/>

	<div class="grid gap-x-16 gap-y-14 lg:grid-cols-[minmax(0,1fr)_300px]">
		<div class="card max-w-[640px] p-[clamp(22px,4vw,36px)]">
			<ContactForm />
		</div>

		<div>
			<span class="kicker">Rather just email?</span>

			<a
				href="mailto:{email}"
				class="link-underline mt-3 block font-mono text-accent text-[clamp(16px,1.8vw,19px)] font-medium break-all"
			>
				{email}
			</a>

			<span class="kicker mt-10 block">Elsewhere</span>

			<div class="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
				{#each socialLinks as link, i (link.url)}
					<ContactCard label={link.label} value={link.handle} href={link.url} tone={toneAt(i)} />
				{/each}
			</div>
		</div>
	</div>
</Section>
