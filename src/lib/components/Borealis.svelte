<script lang="ts">
	import { borealis, type Bind } from '#lib/borealis';
	import Keys from './Keys.svelte';
	import Modal from './Modal.svelte';
	import { isTouch } from '#lib/shell.svelte';

	const MODS = ['Ctrl', 'Super', 'Alt', 'Shift'];
	// Shifted symbols live on their unshifted key
	const SHIFTED: Record<string, string> = { '<': ',', '>': '.', _: '-', '!': '1', '@': '2' };
	const NAMED: Record<string, string> = { '←': 'left', '→': 'right', '↑': 'up', '↓': 'down', return: 'enter', pgup: 'pageup', pgdn: 'pagedown' };

	// [id, label, width in quarter keys]; a row is 15 keys
	type Key = [string, string, number?];
	const chars = (s: string): Key[] => [...s].map((c) => [c, c.toUpperCase()]);
	const rows: Key[][] = [
		[['esc', 'Esc'], ...Array.from({ length: 12 }, (_, i): Key => [`f${i + 1}`, `F${i + 1}`]), ['print', 'Prt'], ['power', 'Pwr']],
		[...chars('`1234567890-='), ['backspace', '⌫', 8]],
		[['tab', 'Tab', 6], ...chars('qwertyuiop[]'), ['\\', '\\', 6]],
		[['caps', 'Caps', 7], ...chars("asdfghjkl;'"), ['enter', 'Enter', 9]],
		[['shift', 'Shift', 9], ...chars('zxcvbnm,./'), ['shift', 'Shift', 11]],
		[['ctrl', 'Ctrl', 6], ['super', 'Super', 5], ['alt', 'Alt', 5], ['space', 'Space', 24], ['pageup', 'PgUp'], ['pagedown', 'PgDn'], ['left', '←'], ['up', '↑'], ['down', '↓'], ['right', '→']]
	];

	function parse([keys, , on]: Bind) {
		const text = keys.replace(/^[^:+]+: /, '');
		const mods = MODS.filter((m) => text.includes(`${m}+`));
		const rest = on ?? text.replace(/(Ctrl|Super|Alt|Shift)\+/g, '');
		const ids = rest === '/' ? ['/'] : rest.split(/ \/ | +/).flatMap((t) => {
			if (t === '1-9') return [...'123456789'];
			const k = t.toLowerCase();
			return [SHIFTED[k] ?? NAMED[k] ?? k];
		});
		return { mods, ids };
	}

	const all = borealis.flatMap((g) => g.binds.map((b) => ({ context: g.context, group: g.name, keys: b[0], action: b[1], ...parse(b) })));
	const contexts = [...new Set(borealis.map((g) => g.context))];

	// Fuzzy: every word is a subsequence of the text; lower score (tighter match) first
	function score(query: string, text: string) {
		let total = 0;
		for (const word of query.toLowerCase().split(/\s+/).filter(Boolean)) {
			const at = text.indexOf(word);
			if (at >= 0) { total += at / 1000; continue; }
			let from = 0, first = -1;
			for (const c of word) {
				const i = text.indexOf(c, from);
				if (i < 0) return Infinity;
				if (first < 0) first = i;
				from = i + 1;
			}
			// letters scattered across the whole line aren't a match
			const spread = from - first - word.length;
			if (spread > word.length * 2) return Infinity;
			total += 1 + spread;
		}
		return total;
	}

	let query = $state('');
	let context = $state('Desktop');
	let mod = $state<string | null>(null);
	let hovered = $state<string | null>(null);
	let pinned = $state<string | null>(null);
	const key = $derived(hovered ?? pinned);

	// Searching looks through every context
	const found = $derived(query.trim()
		? all.map((b) => [score(query, `${b.keys} ${b.action} ${b.group} ${b.context}`.toLowerCase()), b] as const)
			.filter(([s]) => s < Infinity).sort((a, b) => a[0] - b[0]).map(([, b]) => b)
		: all.filter((b) => b.context === context));
	const filtered = $derived(mod ? found.filter((b) => b.mods.includes(mod!)) : found);
	const lit = $derived(new Set(filtered.flatMap((b) => b.ids)));
	// A key's card shows what it does with every modifier
	const list = $derived(key ? found.filter((b) => b.ids.includes(key) || b.mods.some((m) => m.toLowerCase() === key)) : filtered);
	const isMod = (id: string) => MODS.find((m) => m.toLowerCase() === id);

	function press(id: string) {
		const m = isMod(id);
		if (m) mod = mod === m ? null : m;
		else pinned = pinned === id ? null : id;
	}
</script>

<Modal label="Borealis keybinds">
	{#snippet header()}
		<!-- svelte-ignore a11y_autofocus -->
		<input bind:value={query} oninput={() => (pinned = null)} autofocus={!isTouch()} spellcheck="false" aria-label="Search keybinds"/>
	{/snippet}
	<div class="tabs">
		{#each contexts as c}
			<button aria-pressed={!query.trim() && context === c} onclick={() => { context = c; query = ''; pinned = null; }}>{c}</button>
		{/each}
	</div>
	<div class="board">
		{#each rows as row}
			<div class="row">
				{#each row as [id, label, width = 4]}
					{@const m = isMod(id)}
					<button class="key" class:lit={lit.has(id)} aria-pressed={m ? mod === m : pinned === id} style="flex: {width} 1 0"
						onpointerenter={(e) => e.pointerType === 'mouse' && !m && (hovered = id)} onpointerleave={() => (hovered = null)}
						onclick={() => press(id)}><Keys text={label}/></button>
				{/each}
			</div>
		{/each}
	</div>
	<dl aria-live="polite">
		{#each list as b}
			<dt><kbd><Keys text={b.keys}/></kbd></dt>
			<dd>{b.action} <span class="dim">{b.group}</span></dd>
		{:else}
			<dd class="dim">No keybinds</dd>
		{/each}
	</dl>
</Modal>

<style>
	.tabs { display: flex; flex-wrap: wrap; gap: var(--b); }
	.tabs button { flex: 1; font-size: 0.8rem; }

	.board { container-type: inline-size; display: flex; flex-direction: column; gap: 2px; }
	.row { display: flex; gap: 2px; }

	.key {
		min-width: 0;
		height: 6.4cqi;
		padding: 0;
		border-width: 2px;
		overflow: hidden;
		font-size: 1.8cqi;
		opacity: 0.35;
	}
	.key.lit { opacity: 1; border-color: var(--blue3); }
	.key[aria-pressed=true] { opacity: 1; }

	dl {
		display: grid;
		grid-template-columns: auto 1fr;
		align-content: start;
		align-items: center;
		gap: var(--s) var(--l);
		height: 25vh;
		overflow-y: auto;
		margin: 0;
	}
	dd { margin: 0; }
	dd span { font-size: 0.75rem; }
	kbd { display: inline-block; padding: 0 var(--m); white-space: nowrap; }
</style>
