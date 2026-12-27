<script lang="ts">
	import { onMount, tick } from 'svelte';
	import Icon from 'cabin/Icon.svelte';
	import { arrows } from 'cabin/icons.ts';
	import Sidebar from '#lib/Sidebar.svelte';
	import stoneForest from '/imgs/sm/stone-forest.avif?url';
	import { apps, entries, labels, rows, MODS, type Cell, type Chord, type Entry, type Group } from '#lib/keybinds';
	import { HOLDS, SHIFT_AT, cells, holding, pads, places, ratio, spot, type Spot } from '#lib/snowboard';

	type Step = { mods: string; id: string };
	const join = (mods: Iterable<string>) => { const set = new Set(mods); return MODS.filter((m) => set.has(m)).join('+'); };
	const split = (mods: string) => mods.split('+').filter(Boolean);
	const does = (c: Chord, s: Step) => c.mods === s.mods && c.ids.includes(s.id);
	// The ways to do `list`'s binds that start with the steps in `path`
	const under = (list: Entry[], path: Step[]) => list.flatMap((entry) => entry.alts
		.filter((alt) => alt.length > path.length && path.every((s, i) => does(alt[i], s))).map((alt) => ({ entry, alt })));
	// The modifiers (and Snowboard layer) most of the next keys need: held from the start, so the board opens on a full layer
	function usual(list: Entry[], path: Step[]) {
		const count = new Map<string, { at: Spot; n: number }>();
		for (const { alt } of under(list, path)) {
			const at = place(alt[path.length]), key = `${at.held} ${at.mods}`;
			count.set(key, { at, n: (count.get(key)?.n ?? 0) + 1 });
		}
		return [...count.values()].sort((a, b) => b.n - a.n)[0]?.at ?? { mods: '', held: 0 };
	}
	const place = (c: Chord): Spot => (snow ? spot(c) : { mods: c.mods, held: 0 });
	const inGroup = (g: Group) => entries.filter((e) => e.group === g);
	// What All lists: everything but the desktop's and Flurry menus' binds
	const inApps = entries.filter((e) => !['Desktop', 'Flurry menus'].includes(e.app.name));

	let snow = $state(false); // draw Snowboard instead of a normal keyboard
	let app = $state.raw(apps[0]);
	let group = $state.raw(apps[0].groups[0]);
	let all = $state(false); // every app's binds together
	let only = $state.raw<Step | null>(null); // in All, a key does many things: list just that key's
	let path = $state.raw<Step[]>([]); // steps already done: g, then d
	let latched = $state.raw(usual(inGroup(apps[0].groups[0]), []).mods); // modifiers held on the board
	let held = $state(0); // Snowboard's layer keys held on the board
	let selected = $state.raw<Entry | null>(null);
	let nothing = $state(''); // the last key did nothing here
	let hovered = $state.raw<Cell | null>(null);
	let query = $state('');
	let search: HTMLInputElement;
	let board: HTMLElement;
	let menu = $state(false); // phones: the sidebar, unfolded

	const list = $derived(all ? inApps : inGroup(group));

	function openAll() {
		query = '';
		menu = false;
		all = true;
		back();
	}
	function open(g: Group) {
		query = '';
		menu = false;
		all = false;
		app = apps.find((a) => a.groups.includes(g))!;
		group = g;
		back();
	}
	const hold = (at: Spot) => { latched = at.mods; held = at.held; };
	function back() {
		path = [];
		only = null;
		hold(usual(list, []));
		selected = null;
		nothing = '';
	}
	function toggle() {
		snow = !snow;
		only = null;
		nothing = '';
		hold(selected ? place(selected.brief[0].at(-1)!) : usual(list, path));
	}
	// Show a bind on the board, one step before its last key
	async function show(e: Entry) {
		query = '';
		all = false;
		only = null;
		app = e.app;
		group = e.group;
		const alt = e.brief[0], last = alt[alt.length - 1];
		path = alt.slice(0, -1).map((c) => ({ mods: c.mods, id: c.ids[0] }));
		hold(place(last));
		selected = e;
		nothing = '';
		await tick(); // the board is hidden while searching
		board.scrollIntoView({ block: 'nearest' });
	}

	// What each key does, by modifiers and key; n: how many binds that is, or leads on to
	const doing = $derived.by(() => {
		const keys = new Map<string, { entry?: Entry; n: number }>();
		for (const { entry, alt } of under(list, path)) {
			const step = alt[path.length];
			for (const id of step.ids) {
				const k = keys.get(`${step.mods} ${id}`) ?? { n: 0 };
				if (alt.length === path.length + 1) k.entry ??= entry;
				k.n++;
				keys.set(`${step.mods} ${id}`, k);
			}
		}
		return keys;
	});
	// A key with the held modifiers, as the step it does
	const stepOf = (c: Cell): Step => ({ mods: c.shift ? join([...split(latched), 'Shift']) : latched, id: c.id });
	const at = (c: Cell) => { const s = stepOf(c); return doing.get(`${s.mods} ${s.id}`); };
	// Keys that do something with other modifiers or on another layer, and those modifiers and layer keys
	const elsewhere = $derived(new Set(under(list, path).flatMap(({ alt }) => {
		const c = alt[path.length], mods = split(c.mods);
		return [...c.ids, ...(mods.includes('Shift') ? c.ids.map((id) => `Shift ${id}`) : []), ...mods, ...(snow ? holding(spot(c).held) : [])];
	})));

	// One key, with the held modifiers
	function press(c: Cell) {
		nothing = '';
		const step = stepOf(c);
		if (all) {
			const again = only && only.mods === step.mods && only.id === step.id;
			only = !again && at(c) ? step : null;
			if (!at(c)) nothing = [...split(latched), ...holding(held), c.label].join(' + ');
			return;
		}
		for (const from of path.length ? [path, []] : [path]) {
			const hits = under(list, from).filter(({ alt }) => does(alt[from.length], step));
			if (!hits.length) continue;
			selected = hits.find(({ alt }) => alt.length === from.length + 1)?.entry ?? null;
			path = from;
			if (hits.some(({ alt }) => alt.length > from.length + 1)) {
				path = [...from, step];
				hold(usual(list, path));
			}
			return;
		}
		selected = null;
		nothing = [...split(latched), ...holding(held), c.label].join(' + ');
	}

	const extra = new Set(rows[rows.length - 1].map(([id]) => id));
	const isHeld = (id: string) => split(latched).includes(id) || holding(held).includes(id);
	const isMod = (id: string) => MODS.includes(id) || HOLDS.includes(id);
	function click(c: Cell) {
		if (!isMod(c.id)) return press(c);
		const mods = split(latched), bit = HOLDS.indexOf(c.id);
		if (bit >= 0) held ^= 1 << bit;
		else latched = join(mods.includes(c.id) ? mods.filter((m) => m !== c.id) : [...mods, c.id]);
		selected = null;
		only = null;
		nothing = '';
	}
	// Keys keep what they were pressed as when the layer changes, so a held Shift stays where it is
	const snowCells = $derived(cells[held].map((c, i) => (i === SHIFT_AT && isHeld('Shift') ? cells[0][i] : c)));

	const chordOf = (s: Step): Chord => ({ mods: s.mods, ids: [s.id], caps: [...split(s.mods), labels.get(s.id)!] });
	// The keycaps of a step, on the board that's shown
	function capsOf(c: Chord) {
		if (!snow) return c.caps;
		const { mods, held } = spot(c);
		return [...split(mods), ...holding(held), c.caps[c.caps.length - 1]];
	}

	// Typing anywhere goes into the search: focused before the key does its thing, so the letter lands in it
	function keydown(e: KeyboardEvent) {
		if ((e.target as HTMLElement).matches('input')) {
			if (e.key === 'Escape') search.blur();
			return;
		}
		// Shortcuts stay the browser's (AltGr types, though), and so does Space: it scrolls, or presses the focused button
		const shortcut = (e.ctrlKey || e.metaKey || e.altKey) && !e.getModifierState('AltGraph');
		if (!shortcut && e.key !== ' ' && ([...e.key].length === 1 || e.key === 'Dead')) search.focus();
	}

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

	const listed = $derived(found?.slice(0, SHOWN) ?? (only ? list.filter((e) => e.alts.some((alt) => does(alt[0], only!))) : list));

	const shown = $derived(all ? null : (hovered && at(hovered)?.entry) || selected);
	// Of its ways, the one on the hovered key
	const way = $derived(shown && (shown.alts.find((alt) => hovered && alt[alt.length - 1].ids.includes(hovered.id)) ?? shown.brief[0]));
	// The media keys' row, only where something is on it
	const visible = $derived(list.some((e) => e.alts.some((alt) => alt.some((c) => c.ids.some((id) => extra.has(id))))) ? rows : rows.slice(0, -1));

	onMount(() => {
		const go = () => {
			if (location.hash === '#all') return openAll();
			const g = apps.flatMap((a) => a.groups).find((g) => g.id === location.hash.slice(1));
			if (g) open(g);
		};
		go();
		addEventListener('hashchange', go);
		return () => removeEventListener('hashchange', go);
	});
</script>

<svelte:window onkeydown={keydown} />

{#snippet cap(text: string)}{#if arrows[text]}<Icon name={arrows[text][0]} label={arrows[text][1]} />{:else}{text}{/if}{/snippet}
{#snippet keys(alts: Chord[][])}
	<kbd>{#each alts as alt, i}{i ? ' / ' : ''}<span class="way">{#each alt as c, j}{j ? ' ' : ''}{#each capsOf(c) as text, n}{n ? '+' : ''}{@render cap(text)}{/each}{/each}</span>{/each}</kbd>
{/snippet}

{#snippet key(c: Cell, style: string)}
	{@const k = at(c)}
	{@const mod = isMod(c.id)}
	<button class="key" class:lit={k} class:other={!k && elsewhere.has(c.shift ? `Shift ${c.id}` : c.id)} {style} disabled={!c.id}
		aria-pressed={mod ? isHeld(c.id) : only ? does(chordOf(only), stepOf(c)) : !!shown && k?.entry === shown}
		aria-label={k && `${c.label}: ${all ? `${k.n} binds` : k.entry?.action ?? '...'}`}
		onpointerdown={(e) => e.preventDefault()}
		onpointerenter={(e) => e.pointerType === 'mouse' && !mod && (hovered = c)} onpointerleave={() => (hovered = null)}
		onclick={() => click(c)}>{@render cap(c.label)}</button>
{/snippet}

<div class="page">
	<Sidebar label="Apps" bind:open={menu}>
		<h2>Apps</h2>
		<ul>
			<li><a class="button" class:active={all} id="all" href="#all" aria-current={all ? 'true' : undefined} onclick={openAll}>All</a></li>
			{#each apps as a}
				<li>
					<a class="button" href="#{a.groups[0].id}" aria-expanded={!all && a === app} onclick={() => open(a.groups[0])}>{a.name}</a>
					<!-- Every app's, so links to /keybinds#<id> have their target (the build checks them) -->
					<ul hidden={all || a !== app}>
						{#each a.groups as g}<li><a class="button" class:active={!all && g === group} id={g.id} href="#{g.id}" aria-current={!all && g === group ? 'true' : undefined} onclick={() => open(g)}>{g.name}</a></li>{/each}
					</ul>
				</li>
			{/each}
		</ul>
	</Sidebar>

	<article>
		<h1 class="sr-only">Keybinds</h1>
		<div class="scene search" style="--img: url({stoneForest})">
			<input bind:this={search} bind:value={query} type="search" placeholder="Search keybinds" aria-label="Search keybinds" spellcheck="false" autocomplete="off" />
		</div>

		<div hidden={!!found}>
			<!-- One line, whatever it says: the board under it stays put -->
			<div class="now" aria-live="polite">
				{#if shown}
					<p><b>{shown.action}</b> {#if shown.note}<span class="dim">{shown.note}</span>{/if}</p>
					{@render keys([way!])}
				{:else if path.length || only}
					<p>{@render keys([(only ? [only] : path).map(chordOf)])} {only ? `${listed.length} ${listed.length === 1 ? 'bind' : 'binds'}` : '...'}</p>
					<button onclick={back} aria-label="Back"><Icon name="left" /></button>
				{:else}
					<p><b>{all ? 'All' : group.name}</b> <span class="dim">{nothing ? `${nothing} does nothing` : all ? '' : group.note}</span></p>
				{/if}
				<button class="toggle" aria-pressed={snow} onclick={toggle}>Snowboard</button>
			</div>

			<div class="scroll" bind:this={board}>
				<div class="board">
					{#if snow}
						<div class="snow" style:aspect-ratio={ratio}>
							{#each pads as style}<div class="pad" {style}>Trackpad</div>{/each}
							{#each snowCells as c, i}{@render key(c, places[i])}{/each}
						</div>
					{:else}
						{#each visible as row}
							<div class="row">{#each row as [id, label, width = 4]}{@render key({ id, label }, `flex: ${width} 1 0`)}{/each}</div>
						{/each}
					{/if}
				</div>
			</div>
		</div>

		<ul>
			{#each listed as e (e.id)}
				{@const about = [(found || all) && `${e.app.name}, ${e.group.name}`, e.note].filter(Boolean).join('. ')}
				<li>
					<button aria-pressed={e === selected} onclick={() => show(e)}>
						<span>{e.action} {#if about}<span class="dim">{about}</span>{/if}</span>
						{@render keys(e.brief)}
					</button>
				</li>
			{:else}
				<li class="dim">Couldn't find anything ;(</li>
			{/each}
		</ul>
		{#if found && found.length > SHOWN}<p class="dim">+{found.length - SHOWN} more</p>{/if}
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

	kbd { padding: 0 var(--m); }
	.way { white-space: nowrap; }
	.dim { font-size: 0.8rem; }

	.now { display: flex; align-items: center; gap: var(--m); height: 42px; margin: var(--l) 0 var(--m); }
	.now p { flex: 1; min-width: 0; margin: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	.now b { font-size: 1.25rem; color: var(--light3); }
	.now .dim { margin-left: var(--s); }
	.now > :is(kbd, button) { flex: none; }

	/* Phones scroll the board sideways instead of shrinking it past touch size; the padding is room for the hover outline */
	.scroll { overflow-x: auto; padding: var(--b); margin: 0 calc(-1 * var(--b)); }
	.board { container-type: inline-size; min-width: 44rem; display: flex; flex-direction: column; gap: var(--b); }
	.row { display: flex; gap: var(--b); }
	.key { min-width: 0; height: max(2.5rem, 4.6cqi); padding: 0; overflow: hidden; font-size: max(0.65rem, 1.15cqi); white-space: nowrap; opacity: 0.35; touch-action: manipulation; }
	/* Snowboard: every key where the PCB has it */
	.snow { position: relative; }
	.snow :global(.key), .pad { position: absolute; height: auto; }
	.pad { display: grid; place-items: center; border: var(--b) solid var(--dark4); font-size: max(0.65rem, 1.15cqi); opacity: 0.35; }
	.key:disabled { opacity: 0.15; }
	.key.other { opacity: 0.65; }
	.key:is(.lit, [aria-pressed=true]) { opacity: 1; }
	.key.lit { border-color: var(--blue3); }

	/* Rows like the sidebar's: no box until hovered or open */
	article ul { display: grid; gap: var(--b); margin: var(--l) 0 0; padding: 0; list-style: none; }
	li button { display: flex; justify-content: space-between; align-items: center; gap: var(--l); width: 100%; padding: var(--s) var(--m); text-align: left; font-weight: 400; }
	li button:not([aria-pressed=true]) { background: none; border-color: transparent; }
	li .dim { margin-left: var(--s); }

	@media (max-width: 48rem) { .page { grid-template-columns: minmax(0, 1fr); gap: var(--l); } }
</style>
