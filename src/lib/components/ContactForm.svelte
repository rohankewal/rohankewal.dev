<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	import { email, replyTime, turnstileSiteKey } from '$lib/site';

	// Posts to the Worker route in worker/index.ts. Submitting with fetch keeps
	// people on the page, but the plain method="post" action is left intact so
	// the form still works if the script never runs.
	const budgets = [
		'Not sure yet',
		'Under $800',
		'$800 to $1,500',
		'$1,500 to $5,000',
		'Over $5,000'
	];

	const timelines = [
		'As soon as possible',
		'In the next month',
		'In the next few months',
		'Just exploring for now'
	];

	let status = $state<'idle' | 'sending' | 'sent' | 'error'>('idle');
	let error = $state('');

	const field =
		'w-full rounded-field border border-line bg-bg px-3.5 py-2.5 text-[14.5px] text-ink transition-colors duration-150 placeholder:text-faint hover:border-line-strong focus:border-accent';
	const labelText = 'label mb-2 block';

	// A production sitekey is tied to rohankewal.dev, so it refuses to run on
	// localhost. Cloudflare's always-passes test key works on any host, so local
	// runs use that and nobody has to edit a key to try the form out. It needs
	// the matching dummy secret in .dev.vars, which the README covers.
	const DEV_SITE_KEY = '1x00000000000000000000AA';

	type Turnstile = {
		render(element: HTMLElement, options: { sitekey: string; theme: string }): string;
		reset(id?: string): void;
	};

	let widget: HTMLDivElement | undefined = $state();
	let widgetId: string | undefined;

	// Rendered explicitly rather than by the script scanning for .cf-turnstile,
	// because which key to use is only known once the page is in a browser.
	$effect(() => {
		if (!turnstileSiteKey || !widget) return;

		const sitekey = ['localhost', '127.0.0.1'].includes(location.hostname)
			? DEV_SITE_KEY
			: turnstileSiteKey;

		let cancelled = false;

		// The script is async, so it may not have arrived yet.
		function render() {
			if (cancelled) return;

			const api = (window as { turnstile?: Turnstile }).turnstile;
			if (!api) {
				setTimeout(render, 100);
				return;
			}

			// Match the widget to the scheme the page is actually in, rather than to
			// the OS preference Turnstile's own 'auto' would read.
			const theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';

			widgetId = api.render(widget!, { sitekey, theme });
		}

		render();

		return () => {
			cancelled = true;
		};
	});

	// A Turnstile token is good for one submission, so the widget has to be reset
	// after every attempt or a second try fails with "token already spent".
	function resetChallenge() {
		(window as { turnstile?: Turnstile }).turnstile?.reset(widgetId);
	}

	async function submit(event: SubmitEvent) {
		event.preventDefault();

		const form = event.currentTarget as HTMLFormElement;
		status = 'sending';
		error = '';

		try {
			const response = await fetch('/api/contact', {
				method: 'POST',
				headers: { accept: 'application/json' },
				body: new FormData(form)
			});

			const result = (await response.json().catch(() => ({}))) as { error?: string };

			// A 404 here means the Worker is not in front of the site, which is the
			// case under `vite dev`. Anything else without a message gets the status
			// attached, so a failure is diagnosable from a screenshot.
			if (!response.ok) {
				throw new Error(
					result.error ??
						`That did not send (${response.status}). Email me directly at ${email}.`
				);
			}

			form.reset();
			resetChallenge();
			status = 'sent';
		} catch (thrown) {
			resetChallenge();
			status = 'error';
			error =
				thrown instanceof Error && thrown.message
					? thrown.message
					: `That did not send. Email me directly at ${email}.`;
		}
	}
</script>

<svelte:head>
	{#if turnstileSiteKey}
		<script
			src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
			async
			defer
		></script>
	{/if}
</svelte:head>

{#if status === 'sent'}
	<div class="card p-8">
		<div class="flex items-center gap-2.5">
			<span
				aria-hidden="true"
				class="flex size-6 items-center justify-center rounded-full bg-success/12 text-success"
			>
				<svg
					class="size-[13px]"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2.4"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<path d="M5 12.5l4.5 4.5L19 7" />
				</svg>
			</span>
			<p class="text-[17px] font-medium tracking-heading text-ink">
				Thanks, that landed in my inbox.
			</p>
		</div>

		<p class="mt-3 text-[14.5px] leading-[1.65] text-muted">{replyTime}</p>

		<button
			type="button"
			class="link-underline mt-5 text-[14px] font-medium text-ink"
			onclick={() => (status = 'idle')}
		>
			Send another
		</button>
	</div>
{:else}
	<form method="POST" action="/api/contact" onsubmit={submit} class="flex flex-col gap-5">
		<div class="grid gap-5 sm:grid-cols-2">
			<div>
				<label for="name" class={labelText}>Your name</label>
				<input id="name" name="name" required maxlength="120" class={field} />
			</div>

			<div>
				<label for="email" class={labelText}>Email</label>
				<input
					id="email"
					name="email"
					type="email"
					required
					maxlength="200"
					class={field}
				/>
			</div>
		</div>

		<div>
			<label for="project" class={labelText}>What are you building?</label>
			<textarea
				id="project"
				name="project"
				required
				rows="5"
				maxlength="4000"
				placeholder="A few sentences is plenty. What the business does, what you need, and anything that has to work on day one."
				class="{field} resize-y leading-[1.6]"
			></textarea>
		</div>

		<div class="grid gap-5 sm:grid-cols-2">
			<div>
				<label for="budget" class={labelText}>Budget range</label>
				<select id="budget" name="budget" class={field}>
					{#each budgets as budget (budget)}
						<option value={budget}>{budget}</option>
					{/each}
				</select>
			</div>

			<div>
				<label for="timeline" class={labelText}>Timeline</label>
				<select id="timeline" name="timeline" class={field}>
					{#each timelines as timeline (timeline)}
						<option value={timeline}>{timeline}</option>
					{/each}
				</select>
			</div>
		</div>

		<!-- Hidden from people, irresistible to bots. Anything that fills it in is dropped. -->
		<div class="hidden" aria-hidden="true">
			<label for="company">Company</label>
			<input id="company" name="company" tabindex="-1" autocomplete="off" />
		</div>

		{#if turnstileSiteKey}
			<!-- Managed mode, so most people never see anything to click. The widget
			     adds the token as a cf-turnstile-response field inside this form. -->
			<div bind:this={widget}></div>
		{/if}

		{#if status === 'error'}
			<p
				role="alert"
				class="rounded-field border border-line bg-bg-subtle px-3.5 py-3 text-[14px] leading-[1.6] text-ink"
			>
				{error}
			</p>
		{/if}

		<div class="mt-1 flex flex-wrap items-center gap-x-5 gap-y-3">
			<Button
				type="submit"
				label={status === 'sending' ? 'Sending…' : 'Send it'}
				arrow={status !== 'sending'}
				disabled={status === 'sending'}
			/>
			<span class="text-[13px] text-faint">{replyTime}</span>
		</div>
	</form>
{/if}
