<script lang="ts">
	import { onMount } from 'svelte';
	import Icon from 'cabin/Icon.svelte';
	import { arrows } from 'cabin/icons.ts';
	import Logo from '#lib/Logo.svelte';
	import { apps, entries, essentials, how, rows, MODS, type Chord, type Entry, type Group } from '#lib/keybinds';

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

	const list = $derived(inGroup(group));
	const held = $derived(physical ? join([...split(physical), ...split(latched).filter((m) => m === 'Super')]) : latched);

	function open(g: Group) {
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
	function show(e: Entry) {
		target = null;
		app = e.app;
		group = e.group;
		const alt = e.alts[0], last = alt[alt.length - 1];
		path = alt.slice(0, -1).map((c) => ({ mods: c.mods, id: c.ids[0] }));
		latched = last.mods;
		selected = e;
		nothing = '';
		done = true;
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
	let last = $state.raw<Entry | null>(null);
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
		last = null;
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
			last = target;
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

	// A mouse click doesn't keep the button focused: Space and Enter would press it again instead of reaching the board
	const clicked = (e: MouseEvent) => { if (e.detail) (e.target as Element).closest('button')?.blur(); };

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

	onMount(() => {
		streaks = JSON.parse(localStorage.getItem('keybinds') ?? '{}');
		const go = () => {
			const g = apps.flatMap((a) => a.groups).find((g) => g.id === location.hash.slice(1));
			if (g) { target = null; open(g); }
		};
		go();
		addEventListener('hashchange', go);
		return () => removeEventListener('hashchange', go);
	});
</script>

<svelte:window onkeydown={keydown} onkeyup={keyup} onclick={clicked} onblur={() => (physical = '')} />

{#snippet cap(text: string)}{#if arrows[text]}<Icon name={arrows[text][0]} label={arrows[text][1]} />{:else}{text}{/if}{/snippet}
{#snippet keys(alt: Chord[])}
	<span class="chord">
		{#each alt as c, i}{#if i}<span class="dim then">then</span>{/if}{#each c.caps as text, j}{#if j}<span class="dim">+</span>{/if}<kbd>{@render cap(text)}</kbd>{/each}{/each}
	</span>
{/snippet}

<header>
	<a class="logo" href="/" aria-label="Borealis home"><Logo /></a>
	<nav class="buttons" aria-label="Links"><a class="button" href="/docs">Documentation</a></nav>
</header>

<h1>Keybinds</h1>
<p>Press keys on your keyboard or click them here to see what they do. Click Ctrl, Super, Alt or Shift to hold it. <kbd>F2</kbd> searches.</p>

<div class="bar">
	<input bind:this={search} bind:value={query} oninput={() => target && practice()} type="search" placeholder="Search {entries.length} keybinds by what they do, or by key" aria-label="Search keybinds" spellcheck="false" autocomplete="off" />
	<button aria-pressed={!!target} onclick={practice}>{target ? 'Stop practicing' : 'Practice'}</button>
</div>

{#if !target}
	<div class="buttons tabs" role="group" aria-label="App">
		{#each apps as a}<button aria-pressed={a === app} onclick={() => open(a.groups[0])}>{a.name}</button>{/each}
	</div>
	<!-- Every app's, so links to /keybinds#<id> have their target (the build checks them) -->
	{#each apps as a}
		<div class="buttons tabs small" role="group" aria-label="Part of {a.name}" hidden={a !== app || a.groups.length < 2}>
			{#each a.groups as g}<button id={g.id} aria-pressed={g === group} onclick={() => open(g)}>{g.name}</button>{/each}
		</div>
	{/each}
{/if}

<section class="card focused now" aria-live="polite">
	{#if target}
		<div class="ask">
			<div>
				<p class="dim">{target.app.name} · {target.group.name}{target.group.note ? ` (${target.group.note})` : ''}</p>
				<p class="action">{target.action}</p>
				<p>
					{#if hint}{missed ? 'Not quite. ' : 'New one! '}{@render keys(target.alts[0])} <span class="dim">{how(target.alts[0])}</span>
					{:else if typed.length}<span class="dim">Go on...</span>
					{:else if last}<span class="dim">Right! {last.action}: {how(last.alts[0])}</span>
					{:else}<span class="dim">Press it, or click the keys</span>{/if}
				</p>
			</div>
			<div class="buttons">
				<button onclick={() => { missed = true; typed = []; save(target!.id, 0); }}>Show me</button>
				<button onclick={ask}>Skip</button>
			</div>
		</div>
		<div class="bar">
			<select bind:value={scope} onchange={(e) => { e.currentTarget.blur(); ask(); }} aria-label="What to practice">
				<option value="essentials">The essentials</option>
				<option value="group">{group.name}</option>
				<option value="app">All of {app.name}</option>
				<option value="all">Everything</option>
			</select>
			<progress value={learned} max={pool.length} aria-label="Learned"></progress>
			<span>{learned} / {pool.length}</span>
			<button onclick={forget} disabled={!pool.some((e) => e.id in streaks)}>Start over</button>
		</div>
	{:else if shown}
		<p class="action">{shown.action}</p>
		<p>{#each shown.alts as alt, i}{#if i}<span class="dim or">or</span>{/if}{@render keys(alt)}{/each}</p>
		<p class="dim">{how(shown.alts[0])}{shown.note ? `. ${shown.note}` : ''}</p>
	{:else if path.length}
		<p class="action">{path.map((s) => [...split(s.mods), names.get(s.id)].join(' + ')).join(', ')}, then...</p>
		<p class="dim">Let go, then press one of the lit keys</p>
		<p><button onclick={back}>Back</button></p>
	{:else}
		<p class="action">{group.name}</p>
		<p class="dim">{nothing ? `${nothing} does nothing here` : group.note ?? 'Press a lit key'}</p>
	{/if}
</section>

<div class="scroll" bind:this={board}>
	<div class="board">
		{#each rows as row}
			<div class="row">
				{#each row as [id, label, width = 4]}
					{@const k = target ? undefined : layer.get(id)}
					{@const mod = isMod(id)}
					{@const lit = reveal && (mod ? split(reveal.mods).includes(id) : reveal.ids.includes(id))}
					<button class="key" class:lit={k?.entry} class:more={k?.more} class:other={!k && (target || elsewhere.has(id))} class:answer={lit}
						aria-pressed={mod ? held.includes(id) : !!shown && k?.entry === shown}
						style:flex="{width} 1 0"
						onpointerdown={(e) => e.preventDefault()}
						onpointerenter={(e) => e.pointerType === 'mouse' && !mod && (hovered = id)} onpointerleave={() => (hovered = null)}
						onclick={() => click(id)}>
						<span class="label">{@render cap(label)}</span>
						{#if k}<span class="does">{k.entry?.action ?? `${k.more} more...`}</span>{/if}
					</button>
				{/each}
			</div>
		{/each}
	</div>
</div>

{#if !target}
	<h2>{found ? `${found.length} found` : `${app.name}: ${group.name}`}</h2>
	<ul>
		{#each (found ?? list).slice(0, found ? SHOWN : undefined) as e (e.id)}
			<li>
				<button aria-pressed={e === selected} onclick={() => show(e)}>
					<span>{e.action}{#if streaks[e.id] >= LEARNED}<span class="known"> learned</span>{/if}
						{#if found || e.note}<span class="dim note">{[found && `${e.app.name}: ${e.group.name}`, e.note].filter(Boolean).join('. ')}</span>{/if}</span>
					<span class="alts">{#each e.alts as alt, i}{#if i}<span class="dim or">or</span>{/if}{@render keys(alt)}{/each}</span>
				</button>
			</li>
		{/each}
	</ul>
	{#if found && found.length > SHOWN}<p class="dim">{found.length - SHOWN} more: type a bit more to narrow it down</p>{/if}
{/if}

<style>
	header { display: flex; justify-content: space-between; align-items: center; gap: var(--l); }
	.logo { width: 12rem; }
	.logo :global(svg) { display: block; width: 100%; height: auto; }

	.bar { display: flex; flex-wrap: wrap; align-items: center; gap: var(--m); }
	.bar input { flex: 1 1 16rem; min-width: 0; }
	.bar progress { flex: 1 1 8rem; width: auto; }
	.tabs { margin-top: var(--m); }
	.tabs button { flex: 1 0 auto; }
	.small button { padding: var(--s) var(--m); font-size: 0.85rem; }

	/* Tall enough for its longest text, so the board under it stays put */
	.now { min-height: 10rem; margin: var(--m) 0; }
	.now p { margin: 0 0 var(--m); }
	.now p:last-child { margin: 0; }
	.now .action { font-size: 1.5rem; font-weight: 700; line-height: 1.25; }
	.ask { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: start; gap: var(--m); }
	.ask > :first-child { flex: 1 1 20rem; }
	.ask + .bar { margin-top: var(--m); }

	kbd { display: inline-block; min-width: 1.9em; padding: 0 0.4em; text-align: center; white-space: nowrap; }
	.chord { display: inline-flex; flex-wrap: wrap; align-items: center; gap: var(--s); }
	.then, .or { margin: 0 var(--s); font-size: 0.8rem; }

	/* Phones scroll the board sideways instead of shrinking it past touch size; the padding is room for the hover outline */
	.scroll { overflow-x: auto; padding: var(--b); margin: 0 calc(-1 * var(--b)); }
	.board { container-type: inline-size; min-width: 44rem; display: flex; flex-direction: column; gap: var(--b); }
	.row { display: flex; gap: var(--b); }
	.key { display: flex; flex-direction: column; min-width: 0; height: max(2.5rem, 5.4cqi); padding: 2px 4px; overflow: hidden; text-align: left; opacity: 0.3; touch-action: manipulation; }
	.key.other { opacity: 0.65; }
	.key:is(.lit, .more, .answer, [aria-pressed=true]) { opacity: 1; }
	.key.lit { border-color: var(--blue3); }
	.key.more { border-color: var(--purple); }
	.key.answer { border-color: var(--yellow); background: color-mix(in srgb, var(--yellow) 25%, transparent); }
	.label { font-size: max(0.65rem, 1.05cqi); white-space: nowrap; }
	.does { display: none; font-size: 0.65rem; line-height: 1.15; font-weight: 400; hyphens: auto; overflow-wrap: break-word; }
	@container (min-width: 60rem) { .does { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; line-clamp: 3; overflow: hidden; } }

	ul { display: grid; gap: var(--b); margin: 0; padding: 0; list-style: none; }
	li button { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: var(--s) var(--l); width: 100%; text-align: left; font-weight: 400; }
	.alts { display: flex; flex-wrap: wrap; align-items: center; gap: var(--s) 0; }
	.note { display: block; font-size: 0.8rem; }
	.known { font-size: 0.8rem; color: var(--green); }
</style>
