<script lang="ts">
	import { onMount, tick } from 'svelte';
	import Icon from 'cabin/Icon.svelte';
	import { arrows } from 'cabin/icons.ts';
	import Sidebar from '#lib/Sidebar.svelte';
	import hero from '/imgs/sm/hero.avif?url';
	import { apps, entries, essentials, rows, MODS, type Chord, type Entry, type Group } from '#lib/keybinds';

	type Step = { mods: string; id: string };
	const join = (mods: Iterable<string>) => { const set = new Set(mods); return MODS.filter((m) => set.has(m)).join('+'); };
	const split = (mods: string) => mods.split('+').filter(Boolean);
	const does = (c: Chord, s: Step) => c.mods === s.mods && c.ids.includes(s.id);
	// The ways to do `list`'s binds that start with the steps in `path`
	const under = (list: Entry[], path: Step[]) => list.flatMap((entry) => entry.alts
		.filter((alt) => alt.length > path.length && path.every((s, i) => does(alt[i], s))).map((alt) => ({ entry, alt })));
	// The modifiers most of the next keys need: held from the start, so the board opens on a full layer
	function usual(list: Entry[], path: Step[]) {
		const count: Record<string, number> = {};
		for (const { alt } of under(list, path)) count[alt[path.length].mods] = (count[alt[path.length].mods] ?? 0) + 1;
		return Object.entries(count).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '';
	}
	const inGroup = (g: Group) => entries.filter((e) => e.group === g);

	let app = $state.raw(apps[0]);
	let group = $state.raw(apps[0].groups[0]);
	let path = $state.raw<Step[]>([]); // steps already done: g, then d
	let latched = $state.raw(usual(inGroup(apps[0].groups[0]), [])); // modifiers held on the board
	let physical = $state.raw(''); // modifiers held on the real keyboard
	let selected = $state.raw<Entry | null>(null);
	let done = false; // the last key finished a bind: typing on starts over
	let nothing = $state(''); // the last key did nothing here
	let hovered = $state<string | null>(null);
	let query = $state('');
	let search: HTMLInputElement;
	let board: HTMLElement;
	let menu = $state(false); // phones: the sidebar, unfolded

	const list = $derived(inGroup(group));
	const held = $derived(physical ? join([...split(physical), ...split(latched).filter((m) => m === 'Super')]) : latched);

	function open(g: Group) {
		target = null;
		query = '';
		menu = false;
		app = apps.find((a) => a.groups.includes(g))!;
		group = g;
		back();
	}
	function back() {
		path = [];
		latched = usual(inGroup(group), []);
		selected = null;
		nothing = '';
	}
	// Show a bind on the board, one step before its last key
	async function show(e: Entry) {
		target = null;
		query = '';
		app = e.app;
		group = e.group;
		const alt = e.alts[0], last = alt[alt.length - 1];
		path = alt.slice(0, -1).map((c) => ({ mods: c.mods, id: c.ids[0] }));
		latched = last.mods;
		selected = e;
		nothing = '';
		done = true;
		await tick(); // the board is hidden while searching
		board.scrollIntoView({ block: 'nearest' });
	}

	// What each key does with the held modifiers; more: it leads on to further keys
	const layer = $derived.by(() => {
		const keys = new Map<string, { entry?: Entry; more: number }>();
		for (const { entry, alt } of under(list, path)) {
			const step = alt[path.length];
			if (step.mods !== held) continue;
			for (const id of step.ids) {
				const k = keys.get(id) ?? { more: 0 };
				if (alt.length === path.length + 1) k.entry ??= entry;
				else k.more++;
				keys.set(id, k);
			}
		}
		return keys;
	});
	// Keys that do something with other modifiers, and those modifiers
	const elsewhere = $derived(new Set(under(list, path).flatMap(({ alt }) => [...alt[path.length].ids, ...split(alt[path.length].mods)])));

	// One key, with the first of `tries` (modifiers) that means something. Returns whether any did
	function press(id: string, tries: string[], typed: boolean) {
		if (typed && done) path = [];
		done = false;
		nothing = '';
		for (const from of path.length ? [path, []] : [path]) for (const mods of tries) {
			const step = { mods, id };
			const hits = under(list, from).filter(({ alt }) => does(alt[from.length], step));
			if (!hits.length) continue;
			selected = hits.find(({ alt }) => alt.length === from.length + 1)?.entry ?? null;
			path = from;
			if (hits.some(({ alt }) => alt.length > from.length + 1)) {
				path = [...from, step];
				latched = usual(list, path);
			} else done = true;
			return true;
		}
		selected = null;
		nothing = [...split(tries[0]), names.get(id)].join(' + ');
		return false;
	}

	const names = new Map(rows.flat().map(([id, label]) => [id, label]));
	const extra = new Set(rows[rows.length - 1].map(([id]) => id));
	const isMod = (id: string) => MODS.includes(id);
	function click(id: string) {
		if (isMod(id)) {
			const mods = split(latched);
			latched = join(mods.includes(id) ? mods.filter((m) => m !== id) : [...mods, id]);
			selected = null;
			nothing = '';
		} else if (target) answer({ mods: held, id });
		else press(id, [held], false);
	}

	// Practice: a handful at a time, in order. A new bind is shown first, then asked until it was right twice
	const LEARNED = 2, BATCH = 6;
	let scope = $state('essentials');
	let streaks = $state.raw<Record<string, number>>({}); // bind id -> right answers in a row, kept in localStorage
	let target = $state.raw<Entry | null>(null);
	let typed = $state.raw<Step[]>([]);
	let missed = $state(false);
	const pool = $derived(scope === 'essentials' ? essentials : scope === 'app' ? entries.filter((e) => e.app === app) : scope === 'group' ? list : entries);
	const learned = $derived(pool.filter((e) => streaks[e.id] >= LEARNED).length);
	const hint = $derived(target && (missed || !(target.id in streaks)));
	// The next key of the answer, while it is shown
	const reveal = $derived(hint ? (target!.alts.find((alt) => typed.every((s, i) => alt[i] && does(alt[i], s)))?.[typed.length] ?? null) : null);

	function save(id: string, streak: number) {
		streaks = { ...streaks, [id]: streak };
		localStorage.setItem('keybinds', JSON.stringify(streaks));
	}
	function ask() {
		const left = pool.filter((e) => !(streaks[e.id] >= LEARNED)).slice(0, BATCH);
		const from = left.length ? left : pool; // all learned: keep going over them
		const others = from.filter((e) => e !== target);
		target = (others.length ? others : from)[Math.floor(Math.random() * (others.length || from.length))];
		typed = [];
		missed = false;
		latched = '';
	}
	function practice() {
		if (target) { target = null; return back(); }
		query = '';
		ask();
	}
	function answer(step: Step) {
		const so = [...typed, step];
		const alts = target!.alts.filter((alt) => alt.length >= so.length && so.every((s, i) => does(alt[i], s)));
		latched = '';
		if (!alts.length) {
			missed = true;
			typed = [];
			save(target!.id, 0);
		} else if (alts.some((alt) => alt.length === so.length)) {
			save(target!.id, hint ? 0 : (streaks[target!.id] ?? 0) + 1);
			ask();
		} else typed = so;
	}
	function forget() {
		streaks = Object.fromEntries(Object.entries(streaks).filter(([id]) => !pool.some((e) => e.id === id)));
		localStorage.setItem('keybinds', JSON.stringify(streaks));
		ask();
	}

	// Real keyboard -> board. Letters by what they type (any layout), the rest by where they are
	const CODES: Record<string, string> = {
		Escape: 'esc', PrintScreen: 'print', Insert: 'ins', Delete: 'del', Backquote: '`', Minus: '-', Equal: '=', Backspace: 'backspace', Home: 'home',
		Tab: 'tab', BracketLeft: '[', BracketRight: ']', Backslash: '\\', End: 'end', CapsLock: 'caps', Semicolon: ';', Quote: "'", Enter: 'enter', NumpadEnter: 'enter',
		PageUp: 'pgup', Comma: ',', Period: '.', Slash: '/', ArrowUp: 'up', PageDown: 'pgdn', Space: 'space', ArrowLeft: 'left', ArrowDown: 'down', ArrowRight: 'right',
		AudioVolumeMute: 'mute', AudioVolumeDown: 'vol-', AudioVolumeUp: 'vol+', BrightnessDown: 'bright-', BrightnessUp: 'bright+', Power: 'power'
	};
	const keyOf = (e: KeyboardEvent) => /^[a-z]$/i.test(e.key) ? e.key.toLowerCase()
		: CODES[e.code] ?? e.code.match(/^(?:Key|Digit)(.)$/)?.[1].toLowerCase() ?? (/^F\d+$/.test(e.code) ? e.code.toLowerCase() : '');
	const MOD_KEYS: Record<string, string> = { Control: 'Ctrl', Meta: 'Super', OS: 'Super', Super: 'Super', Alt: 'Alt', Shift: 'Shift' };
	const modsOf = (e: KeyboardEvent) => [e.ctrlKey && 'Ctrl', e.metaKey && 'Super', e.altKey && 'Alt', e.shiftKey && 'Shift'].filter((m) => m !== false);
	const SCROLLS = ['up', 'down', 'pgup', 'pgdn', 'home', 'end', 'space'];

	function keydown(e: KeyboardEvent) {
		const on = e.target as HTMLElement;
		const plain = !e.ctrlKey && !e.metaKey && !e.altKey;
		if (e.code === 'F2' && plain) {
			e.preventDefault();
			return search.focus();
		}
		if (on.matches('input, select')) {
			if (e.key === 'Escape') on.blur();
			return;
		}
		const mod = MOD_KEYS[e.key];
		physical = join(mod ? [...modsOf(e), mod] : modsOf(e));
		if (mod || e.repeat) return;
		const id = keyOf(e);
		// Left to the browser: moving focus, pressing the focused button, copying selected text
		if (!names.has(id) || (id === 'tab' && plain) || (plain && ['enter', 'space'].includes(id) && on.closest('button, a'))
			|| (e.ctrlKey && id === 'c' && String(getSelection()))) return;
		if (target) {
			e.preventDefault();
			return answer({ mods: join([...split(physical), ...split(latched)]), id });
		}
		const hit = press(id, [...new Set([physical, held, latched])], true);
		if (hit && !(plain && SCROLLS.includes(id))) e.preventDefault();
	}
	const keyup = (e: KeyboardEvent) => { physical = join(modsOf(e).filter((m) => m !== MOD_KEYS[e.key])); };

	// A mouse click doesn't keep the button or link focused: Space and Enter would press it again instead of reaching the board
	const clicked = (e: MouseEvent) => { if (e.detail) (e.target as Element).closest<HTMLElement>('button, a')?.blur(); };

	// Fuzzy: every word is in the text, or a subsequence of it; tighter matches first
	function score(words: string[], text: string) {
		let total = 0;
		for (const word of words) {
			const at = text.indexOf(word);
			if (at >= 0) { total += at / 1000; continue; }
			let from = 0, first = -1;
			for (const c of word) {
				const i = text.indexOf(c, from);
				if (i < 0) return Infinity;
				if (first < 0) first = i;
				from = i + 1;
			}
			const spread = from - first - word.length;
			if (spread > word.length) return Infinity; // letters scattered across the line aren't a match
			total += 1 + spread;
		}
		return total;
	}
	const words = $derived(query.toLowerCase().replace(/\s*\+\s*(?=\S)/g, '+').split(/\s+/).filter(Boolean));
	const found = $derived(words.length ? entries.map((e) => [score(words, e.text), e] as const)
		.filter(([s]) => s < Infinity).sort((a, b) => a[0] - b[0]).map(([, e]) => e) : null);
	const SHOWN = 80;

	const shown = $derived((hovered && !target && layer.get(hovered)?.entry) || selected);
	// Of its ways, the one on the hovered key
	const way = $derived(shown && (shown.alts.find((alt) => hovered && alt[alt.length - 1].ids.includes(hovered)) ?? shown.alts[0]));
	// The mouse and media keys' row, only where something is on it
	const visible = $derived(target || list.some((e) => e.alts.some((alt) => alt.some((c) => c.ids.some((id) => extra.has(id))))) ? rows : rows.slice(0, -1));

	onMount(() => {
		streaks = JSON.parse(localStorage.getItem('keybinds') ?? '{}');
		const go = () => {
			const g = apps.flatMap((a) => a.groups).find((g) => g.id === location.hash.slice(1));
			if (g) open(g);
		};
		go();
		addEventListener('hashchange', go);
		return () => removeEventListener('hashchange', go);
	});
</script>

<svelte:window onkeydown={keydown} onkeyup={keyup} onclick={clicked} onblur={() => (physical = '')} />

{#snippet cap(text: string)}{#if arrows[text]}<Icon name={arrows[text][0]} label={arrows[text][1]} />{:else}{text}{/if}{/snippet}
{#snippet keys(alts: Chord[][])}
	<kbd>{#each alts as alt, i}{i ? ' / ' : ''}<span class="way">{#each alt as c, j}{j ? ' ' : ''}{#each c.caps as text, n}{n ? '+' : ''}{@render cap(text)}{/each}{/each}</span>{/each}</kbd>
{/snippet}

<div class="page">
	<Sidebar label="Apps" bind:open={menu}>
		<ul><li><a class="button" href="/docs">Documentation</a></li></ul>
		<h2>Keybinds</h2>
		<ul>
			{#each apps as a}
				<li>
					<a class="button" href="#{a.groups[0].id}" aria-expanded={a === app} onclick={() => open(a.groups[0])}>{a.name}</a>
					<!-- Every app's, so links to /keybinds#<id> have their target (the build checks them) -->
					<ul hidden={a !== app}>
						{#each a.groups as g}<li><a class="button" class:active={g === group} id={g.id} href="#{g.id}" aria-current={g === group ? 'true' : undefined} onclick={() => open(g)}>{g.name}</a></li>{/each}
					</ul>
				</li>
			{/each}
		</ul>
	</Sidebar>

	<article>
		<h1 class="sr-only">Keybinds</h1>
		<div class="scene search" style="--img: url({hero})">
			<input bind:this={search} bind:value={query} oninput={() => target && practice()} type="search" placeholder="Search keybinds" aria-label="Search keybinds" spellcheck="false" autocomplete="off" />
			<kbd>F2</kbd>
			<button aria-pressed={!!target} onclick={practice}>Practice</button>
		</div>

		<div hidden={!!found}>
			<!-- One line, whatever it says: the board under it stays put -->
			<div class="now" aria-live="polite">
				{#if target}
					<p><b>{target.action}</b> <span class="dim">{target.app.name}, {target.group.name}</span></p>
					{#if hint}<span class="hinted" class:missed>{@render keys([target.alts[0]])}</span>{/if}
					<div class="buttons">
						{#if !hint}<button onclick={() => { missed = true; typed = []; save(target!.id, 0); }}>Show</button>{/if}
						<button onclick={ask}>Skip</button>
					</div>
				{:else if shown}
					<p><b>{shown.action}</b> {#if shown.note}<span class="dim">{shown.note}</span>{/if}</p>
					{@render keys([way!])}
				{:else if path.length}
					<p><kbd>{path.map((s) => [...split(s.mods), names.get(s.id)].join('+')).join(' ')}</kbd> ...</p>
					<button onclick={back} aria-label="Back"><Icon name="left" /></button>
				{:else}
					<p><b>{group.name}</b> <span class="dim">{nothing ? `${nothing} does nothing` : group.note}</span></p>
				{/if}
			</div>

			<div class="scroll" bind:this={board}>
				<div class="board">
					{#each visible as row}
						<div class="row">
							{#each row as [id, label, width = 4]}
								{@const k = target ? undefined : layer.get(id)}
								{@const mod = isMod(id)}
								{@const lit = reveal && (mod ? split(reveal.mods).includes(id) : reveal.ids.includes(id))}
								<button class="key" class:lit={k || lit} class:other={!k && (target || elsewhere.has(id))}
									aria-pressed={mod ? held.includes(id) : !!shown && k?.entry === shown}
									aria-label={k?.entry && `${label}: ${k.entry.action}`}
									style:flex="{width} 1 0"
									onpointerdown={(e) => e.preventDefault()}
									onpointerenter={(e) => e.pointerType === 'mouse' && !mod && (hovered = id)} onpointerleave={() => (hovered = null)}
									onclick={() => click(id)}>{@render cap(label)}</button>
							{/each}
						</div>
					{/each}
				</div>
			</div>
		</div>

		{#if target}
			<div class="progress">
				<select bind:value={scope} onchange={(e) => { e.currentTarget.blur(); ask(); }} aria-label="What to practice">
					<option value="essentials">Essentials</option>
					<option value="group">{group.name}</option>
					<option value="app">{app.name}</option>
					<option value="all">Everything!</option>
				</select>
				<progress value={learned} max={pool.length} aria-label="Learned"></progress>
				<span>{learned}/{pool.length}</span>
				<button onclick={forget} disabled={!pool.some((e) => e.id in streaks)}>Reset</button>
			</div>
		{:else}
			<ul>
				{#each (found ?? list).slice(0, found ? SHOWN : undefined) as e (e.id)}
					{@const about = [found && `${e.app.name}, ${e.group.name}`, e.note].filter(Boolean).join('. ')}
					<li>
						<button aria-pressed={e === selected} onclick={() => show(e)}>
							<span class:known={streaks[e.id] >= LEARNED}>{e.action} {#if about}<span class="dim">{about}</span>{/if}</span>
							{@render keys(e.alts)}
						</button>
					</li>
				{:else}
					<li class="dim">Couldn't find anything ;(</li>
				{/each}
			</ul>
			{#if found && found.length > SHOWN}<p class="dim">+{found.length - SHOWN} more</p>{/if}
		{/if}
	</article>
</div>

<style>
	/* The docs' layout */
	.page { display: grid; grid-template-columns: 14rem minmax(0, 1fr); gap: calc(2 * var(--l)); align-items: start; }
	.page :global(li ul) { margin: var(--b) 0 var(--b) var(--m); border-left: var(--b) solid var(--dark4); }
	article { min-width: 0; }

	/* The launcher's header: type straight into the wallpaper */
	.search { display: flex; align-items: center; gap: var(--m); }
	.search input { flex: 1; min-width: 0; }
	@media not (pointer: fine) { .search kbd { display: none; } }

	kbd { padding: 0 var(--m); }
	.way { white-space: nowrap; }
	.dim { font-size: 0.8rem; }

	.now { display: flex; align-items: center; gap: var(--m); height: 42px; margin: var(--l) 0 var(--m); }
	.now p { flex: 1; min-width: 0; margin: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	.now b { font-size: 1.25rem; color: var(--light3); }
	.now .dim { margin-left: var(--s); }
	.now > kbd, .hinted { flex: none; }
	.missed :global(kbd) { border-color: var(--red); }

	/* Phones scroll the board sideways instead of shrinking it past touch size; the padding is room for the hover outline */
	.scroll { overflow-x: auto; padding: var(--b); margin: 0 calc(-1 * var(--b)); }
	.board { container-type: inline-size; min-width: 44rem; display: flex; flex-direction: column; gap: var(--b); }
	.row { display: flex; gap: var(--b); }
	.key { min-width: 0; height: max(2.5rem, 4.6cqi); padding: 0; overflow: hidden; font-size: max(0.65rem, 1.15cqi); white-space: nowrap; opacity: 0.35; touch-action: manipulation; }
	.key.other { opacity: 0.65; }
	.key:is(.lit, [aria-pressed=true]) { opacity: 1; }
	.key.lit { border-color: var(--blue3); }

	.progress { display: flex; flex-wrap: wrap; align-items: center; gap: var(--m); margin-top: var(--m); }
	.progress progress { flex: 1 1 8rem; width: auto; }

	/* Rows like the sidebar's: no box until hovered or open */
	article ul { display: grid; gap: var(--b); margin: var(--l) 0 0; padding: 0; list-style: none; }
	li button { display: flex; justify-content: space-between; align-items: center; gap: var(--l); width: 100%; padding: var(--s) var(--m); text-align: left; font-weight: 400; }
	li button:not([aria-pressed=true]) { background: none; border-color: transparent; }
	li .dim { margin-left: var(--s); }
	.known { color: var(--green); }

	@media (max-width: 48rem) { .page { grid-template-columns: minmax(0, 1fr); gap: var(--l); } }
</style>
