<script lang="ts">
	import { openSourceProjects, projects, toolGroups } from '$lib/data';
	import { location } from '$lib/site';

	// The hero's centrepiece: a little read-only editor with two files. It is
	// always dark and drawn in Catppuccin Mocha whichever scheme the page is in.
	// Every value in both files comes from data.ts or site.ts, so it cannot drift
	// from the rest of the site.
	//
	// Click into it (or tab to it) and it takes a small set of vim motions:
	//   h j k l, arrows   move            0 $          start / end of line
	//   w b               word motions    gg G         top / bottom
	//   Ctrl-d Ctrl-u     half page       gt gT        next / previous file
	//   a number prefix   repeats (5j)    Enter        open the link on the line
	// Escape clears a pending count, and Tab still leaves the editor as normal.

	type Kind = 'kw' | 'var' | 'prop' | 'str' | 'bool' | 'num' | 'punc' | 'com';
	type Tok = { t: string; c?: Kind };
	type Line = Tok[];

	// ---- about.ts ---------------------------------------------------------

	const group = (label: string) => toolGroups.find((g) => g.label === label)?.items ?? [];
	const extras = toolGroups
		.filter((g) => g.label !== 'Sites & stores' && g.label !== 'Custom apps')
		.flatMap((g) => g.items);

	const str = (v: string): Tok => ({ t: `'${v}'`, c: 'str' });
	const list = (items: string[]): Tok[] => [
		{ t: '[', c: 'punc' },
		...items.flatMap((v, i) => (i ? [{ t: ', ', c: 'punc' as const }, str(v)] : [str(v)])),
		{ t: ']', c: 'punc' }
	];
	const prop = (k: string, v: Tok[]): Line => [
		{ t: '  ' },
		{ t: k, c: 'prop' },
		{ t: ': ', c: 'punc' },
		...v,
		{ t: ',', c: 'punc' }
	];

	const about: Line[] = [
		[{ t: '// the short version', c: 'com' }],
		[
			{ t: 'export const ', c: 'kw' },
			{ t: 'rohan', c: 'var' },
			{ t: ' = {', c: 'punc' }
		],
		prop('role', [str('Freelance web developer')]),
		prop('also', [str('Full stack engineer')]),
		prop('basedIn', [str(location)]),
		prop('sites', list(group('Sites & stores'))),
		prop('apps', list(group('Custom apps'))),
		prop('extras', list(extras)),
		prop('available', [{ t: 'true', c: 'bool' }]),
		[{ t: '};', c: 'punc' }]
	];

	// ---- projects.json ----------------------------------------------------

	// The same projects the /projects page shows, trimmed to the fields that
	// read well as data. Summaries are left out so lines stay a sane length.
	const projectsData = {
		clients: projects.map((p) => ({
			name: p.name,
			url: p.url,
			role: p.role,
			stack: p.stack.split(', '),
			industry: p.industry
		})),
		openSource: openSourceProjects.map((p) => ({
			name: p.name,
			language: p.language,
			url: p.url
		}))
	};

	function tokenizeJson(text: string): Line[] {
		const pattern =
			/("(?:[^"\\]|\\.)*")(\s*:)?|\b(true|false|null)\b|(-?\d+(?:\.\d+)?)|([{}[\],])|(\s+)/g;
		return text.split('\n').map((source) => {
			const line: Line = [];
			for (const m of source.matchAll(pattern)) {
				if (m[1] && m[2]) line.push({ t: m[1], c: 'prop' }, { t: m[2], c: 'punc' });
				else if (m[1]) line.push({ t: m[1], c: 'str' });
				else if (m[3]) line.push({ t: m[3], c: 'bool' });
				else if (m[4]) line.push({ t: m[4], c: 'num' });
				else if (m[5]) line.push({ t: m[5], c: 'punc' });
				else line.push({ t: m[0] });
			}
			return line;
		});
	}

	const files = [
		{ name: 'about.ts', badge: 'TS', badgeClass: 'text-[#89b4fa]', lines: about },
		{
			name: 'projects.json',
			badge: '{}',
			badgeClass: 'text-[#f9e2af]',
			lines: tokenizeJson(JSON.stringify(projectsData, null, 2))
		}
	];

	const colour: Record<Kind, string> = {
		kw: 'text-[#cba6f7]',
		var: 'text-[#f9e2af]',
		prop: 'text-[#89b4fa]',
		str: 'text-[#a6e3a1]',
		bool: 'text-[#fab387]',
		num: 'text-[#fab387]',
		punc: 'text-[#9399b2]',
		com: 'text-[#7f849c] italic'
	};

	// ---- editor state -----------------------------------------------------

	const VISIBLE = 12;
	const HALF = VISIBLE / 2;

	let active = $state(0);
	let row = $state(0);
	let col = $state(0);
	// Vim remembers the column you wanted, so moving through a short line and
	// back out lands where you started rather than at the short line's end.
	let wantCol = $state(0);
	let pending = $state('');
	let count = $state('');
	let focused = $state(false);
	let message = $state('');

	let scroller: HTMLDivElement | undefined = $state();
	let meter: HTMLSpanElement | undefined = $state();

	let file = $derived(files[active]);
	let texts = $derived(file.lines.map((l) => l.map((t) => t.t).join('')));

	const lastCol = (r: number) => Math.max(0, texts[r].length - 1);

	function moveTo(r: number, c: number, keepWant = false) {
		row = Math.max(0, Math.min(r, texts.length - 1));
		col = Math.max(0, Math.min(c, lastCol(row)));
		if (!keepWant) wantCol = col;
		message = '';
		reveal();
	}

	function moveRows(delta: number) {
		row = Math.max(0, Math.min(row + delta, texts.length - 1));
		col = Math.min(wantCol, lastCol(row));
		message = '';
		reveal();
	}

	function switchFile(next: number) {
		active = (next + files.length) % files.length;
		row = 0;
		col = 0;
		wantCol = 0;
		message = `"${files[active].name}" ${files[active].lines.length}L`;
		if (scroller) scroller.scrollTop = 0;
	}

	// Keep the cursor line inside the scrolling viewport.
	function reveal() {
		queueMicrotask(() => {
			scroller
				?.querySelector<HTMLElement>(`[data-row="${row}"]`)
				?.scrollIntoView({ block: 'nearest' });
		});
	}

	const isWord = (ch: string | undefined) => !!ch && /\w/.test(ch);

	function wordForward() {
		let r = row;
		let c = col;
		const text = () => texts[r];
		// Leave the current word, then skip whitespace and punctuation runs.
		const startWord = isWord(text()[c]);
		while (c < text().length && isWord(text()[c]) === startWord && text()[c] !== ' ') c++;
		while (true) {
			while (c < text().length && text()[c] === ' ') c++;
			if (c < text().length) break;
			if (r >= texts.length - 1) {
				c = lastCol(r);
				break;
			}
			r++;
			c = 0;
		}
		moveTo(r, c);
	}

	function wordBack() {
		let r = row;
		let c = col - 1;
		while (true) {
			while (c >= 0 && texts[r][c] === ' ') c--;
			if (c >= 0) break;
			if (r === 0) {
				c = 0;
				break;
			}
			r--;
			c = texts[r].length - 1;
		}
		const inWord = isWord(texts[r][c]);
		while (c > 0 && isWord(texts[r][c - 1]) === inWord && texts[r][c - 1] !== ' ') c--;
		moveTo(r, Math.max(0, c));
	}

	function openLink() {
		const url = texts[row].match(/https?:\/\/[^"'\s]+/)?.[0];
		if (url) {
			window.open(url, '_blank', 'noopener,noreferrer');
			message = `opened ${url.replace(/^https?:\/\//, '')}`;
		} else {
			message = 'no link on this line';
		}
	}

	function onkeydown(event: KeyboardEvent) {
		if (event.metaKey || event.altKey) return;

		const key = event.key;
		const n = Math.max(1, parseInt(count || '1', 10));

		if (event.ctrlKey) {
			if (key === 'd' || key === 'u') {
				event.preventDefault();
				moveRows((key === 'd' ? HALF : -HALF) * n);
				count = '';
				pending = '';
			}
			return;
		}

		// A count prefix. A bare 0 is "start of line", not the start of a count.
		if (/^[0-9]$/.test(key) && !(key === '0' && count === '')) {
			event.preventDefault();
			count += key;
			return;
		}

		if (pending === 'g') {
			event.preventDefault();
			pending = '';
			if (key === 'g') moveTo(count ? n - 1 : 0, 0);
			else if (key === 't') switchFile(active + 1);
			else if (key === 'T') switchFile(active - 1);
			count = '';
			return;
		}

		let handled = true;
		switch (key) {
			case 'j':
			case 'ArrowDown':
				moveRows(n);
				break;
			case 'k':
			case 'ArrowUp':
				moveRows(-n);
				break;
			case 'h':
			case 'ArrowLeft':
				moveTo(row, col - n);
				break;
			case 'l':
			case 'ArrowRight':
				moveTo(row, col + n);
				break;
			case 'w':
				for (let i = 0; i < n; i++) wordForward();
				break;
			case 'b':
				for (let i = 0; i < n; i++) wordBack();
				break;
			case '0':
			case 'Home':
				moveTo(row, 0);
				break;
			case '^':
				moveTo(row, texts[row].search(/\S|$/));
				break;
			case '$':
			case 'End':
				moveTo(row, lastCol(row));
				break;
			case 'G':
				moveTo(count ? n - 1 : texts.length - 1, 0);
				break;
			case 'g':
				pending = 'g';
				return event.preventDefault();
			case 'Enter':
				openLink();
				break;
			case 'Escape':
				message = '';
				break;
			default:
				handled = false;
		}

		if (handled) event.preventDefault();
		count = '';
		pending = '';
	}

	// Split a line's tokens around the cursor column so the character under
	// the cursor can be drawn as a block.
	function segments(line: Line, cursorCol: number) {
		const out: { t: string; c?: Kind; cursor?: boolean }[] = [];
		let pos = 0;
		for (const tok of line) {
			const end = pos + tok.t.length;
			if (cursorCol >= pos && cursorCol < end) {
				const i = cursorCol - pos;
				if (i) out.push({ t: tok.t.slice(0, i), c: tok.c });
				out.push({ t: tok.t[i], c: tok.c, cursor: true });
				if (i + 1 < tok.t.length) out.push({ t: tok.t.slice(i + 1), c: tok.c });
			} else {
				out.push(tok);
			}
			pos = end;
		}
		if (cursorCol >= pos) out.push({ t: ' ', cursor: true });
		return out;
	}
</script>

<div
	class="overflow-hidden rounded-[16px] border border-term-border bg-term-bg text-left font-mono text-term-text shadow-window"
>
	<!-- Title bar with traffic lights and the two file tabs. -->
	<div class="flex items-center gap-4 border-b border-term-border bg-term-bar px-4">
		<div aria-hidden="true" class="flex gap-2 py-3.5">
			<span class="size-3 rounded-full bg-[#f38ba8]"></span>
			<span class="size-3 rounded-full bg-[#f9e2af]"></span>
			<span class="size-3 rounded-full bg-[#a6e3a1]"></span>
		</div>
		<div role="tablist" aria-label="Files" class="flex self-stretch text-[12.5px]">
			{#each files as f, i (f.name)}
				<button
					type="button"
					role="tab"
					id="code-tab-{i}"
					aria-selected={active === i}
					aria-controls="code-panel"
					onclick={() => switchFile(i)}
					class="flex items-center gap-2 border-x px-4 transition-colors {active === i
						? 'border-term-border bg-term-bg text-term-text'
						: 'border-transparent text-term-dim hover:text-term-text'}"
				>
					<span class={f.badgeClass}>{f.badge}</span>
					{f.name}
				</button>
			{/each}
		</div>
	</div>

	<!-- The buffer. Focusable so it can take vim keys; the label spells them
	     out for screen reader users, who would otherwise never find them. -->
	<div
		bind:this={scroller}
		id="code-panel"
		role="tabpanel"
		aria-labelledby="code-tab-{active}"
		aria-label="{file.name}. Use h j k l to move, g g and G to jump, g t to switch files, Enter to open a link."
		tabindex="0"
		{onkeydown}
		onfocus={() => (focused = true)}
		onblur={() => {
			focused = false;
			pending = '';
			count = '';
		}}
		class="relative overflow-auto py-4 text-[clamp(12px,1.35vw,14.5px)] leading-[1.85] outline-none focus-visible:ring-2 focus-visible:ring-[#89b4fa]/60 focus-visible:ring-inset"
		style="height: calc({VISIBLE} * 1.85em + 2rem)"
	>
		<span bind:this={meter} aria-hidden="true" class="invisible absolute">0000000000</span>
		<pre class="m-0 w-max min-w-full"><code
				>{#each file.lines as line, r (active + ':' + r)}<span
						data-row={r}
						role="presentation"
						onmousedown={(e) => {
							// Put the cursor where the line was clicked. The font is
							// monospaced, so the column is just offset / glyph width.
							const textEl = (e.currentTarget as HTMLElement).lastElementChild as HTMLElement;
							const glyph = (meter?.getBoundingClientRect().width ?? 80) / 10;
							moveTo(r, Math.floor((e.clientX - textEl.getBoundingClientRect().left) / glyph));
						}}
						class="flex pr-6 {r === row ? 'bg-[#313244]/55' : ''}"
						><span
							aria-hidden="true"
							class="w-12 shrink-0 pr-4 text-right select-none {r === row
								? 'text-[#f9e2af]'
								: 'text-[#585b70]'}">{r === row || !focused ? r + 1 : Math.abs(r - row)}</span
						><span
							>{#each r === row ? segments(line, col) : line as seg, j (j)}{#if 'cursor' in seg && seg.cursor}<span
										class={focused
											? 'bg-[#f5e0dc] text-[#11111b]'
											: 'outline outline-1 -outline-offset-1 outline-[#f5e0dc]/70'}>{seg.t}</span
									>{:else}<span class={seg.c ? colour[seg.c] : ''}>{seg.t}</span>{/if}{/each}</span
						></span
					>{/each}</code
			></pre>
	</div>

	<!-- Vim-style status line, then the command line underneath it. -->
	<div class="flex items-stretch border-t border-term-border bg-term-bar text-[12px]">
		<span
			class="px-3 py-1.5 font-bold tracking-wide {focused
				? 'bg-[#a6e3a1] text-[#11111b]'
				: 'bg-[#45475a] text-term-text'}"
		>
			{focused ? 'NORMAL' : 'IDLE'}
		</span>
		<span class="flex items-center px-3 text-term-text">{file.name}</span>
		<span class="ml-auto flex items-center gap-3 px-3 text-term-dim">
			{#if count || pending}<span class="text-[#f9e2af]">{count}{pending}</span>{/if}
			<span>{row + 1}:{col + 1}</span>
			<span class="hidden sm:inline">
				{texts.length <= VISIBLE
					? 'All'
					: row === 0
						? 'Top'
						: row === texts.length - 1
							? 'Bot'
							: `${Math.round(((row + 1) / texts.length) * 100)}%`}
			</span>
		</span>
	</div>
	<div class="min-h-[2.4em] px-4 py-2 text-[12.5px] text-term-dim">
		{#if message}
			{message}
		{:else if focused}
			<span class="text-[#a6adc8]">hjkl</span> move ·
			<span class="text-[#a6adc8]">w b</span> words ·
			<span class="text-[#a6adc8]">gg G</span> jump ·
			<span class="text-[#a6adc8]">gt</span> next file ·
			<span class="text-[#a6adc8]">↵</span> open link
		{:else}
			<span class="text-[#a6e3a1]">~/rohan</span><span class="text-[#cba6f7]"> ❯ </span>click in
			and use vim keys, or open <span class="text-term-text">projects.json</span>
			<span
				aria-hidden="true"
				class="animate-blink ml-0.5 inline-block h-[1.05em] w-[0.55em] translate-y-[3px] bg-term-text"
			></span>
		{/if}
	</div>
</div>
