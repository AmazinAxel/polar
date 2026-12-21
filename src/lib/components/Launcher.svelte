<script lang="ts">
	import { page } from '$app/state';
	import { otherShowcases, minecraftServers, launcherDefaults } from '#lib/config';
	import { closeModal, toggleModal, openProject, takeLauncherQuery } from '#lib/shell.svelte';
	import Modal from './Modal.svelte';
	import Icon from 'cabin/Icon.svelte';

	// external: opens in a new tab, marked with the external arrow
	// aliases: other words that find it (matched like the name, not shown)
	type Item = { name: string; run: (newTab: boolean) => void; external?: boolean; aliases?: string[]; journal?: boolean };

	const open = (url: string) => () => window.open(url, '_blank', 'noopener');

	const items: Item[] = $derived([
		{ name: 'Go to Minecraft server projects', run: () => document.getElementById('mc')?.scrollIntoView(), aliases: ['servers', 'minecraft'] },
		{ name: 'Go to my other projects', run: () => document.getElementById('projects')?.scrollIntoView(), aliases: ['portfolio', 'apps'] },
		{ name: 'Contact me', run: () => toggleModal('contact'), aliases: ['email', 'message', 'reach'] },
		{ name: 'MC small text converter', run: () => toggleModal('textconverter'), aliases: ['font', 'tiny text', 'unicode'] },
		{ name: 'MC emoji picker', run: () => toggleModal('emojipicker'), aliases: ['emote', 'symbols', 'unicode'] },
		{ name: 'My journal', run: open('https://journal.amazinaxel.com'), external: true, journal: true, aliases: ['blog', 'posts', 'writing'] },
		{ name: 'Site source', run: open('https://github.com/AmazinAxel/polar'), external: true, aliases: ['github', 'code', 'repo'] },
		{ name: 'Playboard Discord server', run: open('https://discord.playboardmc.com'), external: true, aliases: ['chat', 'community'] },
		...otherShowcases.map((p, i) => ({ name: p.title, run: () => (p.url ? window.open(p.url, '_blank', 'noopener') : openProject(i)) })),
		...minecraftServers.flatMap((s) =>
			s.links.map((l) => ({ name: l.launcher, run: open(l.href), external: true }))),
				{ name: 'Site keybinds', run: () => toggleModal('keybinds'), aliases: ['shortcuts', 'hotkeys', 'keys'] },
		{ name: 'Borealis keybinds', run: open('https://borealis.amazinaxel.com/keybinds'), external: true, aliases: ['shortcuts', 'hotkeys', 'keys'] },
		{ name: 'Snowboard keyboard layout', run: () => toggleModal('snowboard'), aliases: ['keyboard', 'layout'] },
		...(page.data.journal as { title: string; url: string }[]).map((e) => ({ name: e.title, run: open(e.url), external: true, journal: true })),
	]);

	// flurry launcher (lib/searchDialog.rs, lib/apps.rs query), but matching from any word: any
	// case, names starting with it first, then shortest, five at most. Empty: the defaults.
	// Name first, then aliases: a hit on the name outranks one only on an alias
	const words = (i: Item) => [i.name, ...(i.aliases ?? [])].map((w) => ` ${w.toLowerCase()}`);
	const hit = (i: Item, q: string) => words(i).some((w) => w.includes(` ${q.toLowerCase()}`));
	const starts = (i: Item, q: string) => words(i).some((w) => w.startsWith(` ${q.toLowerCase()}`));
	const named = (i: Item, q: string) => ` ${i.name.toLowerCase()}`.includes(` ${q.toLowerCase()}`);
	const search = (q: string): Item[] =>
		q
			? items.filter((i) => hit(i, q))
				.sort((a, b) => Number(named(b, q)) - Number(named(a, q)) || Number(starts(b, q)) - Number(starts(a, q)) || a.name.length - b.name.length).slice(0, 5)
			: launcherDefaults.map((n) => items.find((i) => i.name === n)).filter((i): i is Item => !!i);

	let query = $state(takeLauncherQuery());
	let selected = $state(0);
	const results = $derived(search(query));
	// The right-side arrow-keys tip points at the first journal entry in the results
	const journalRow = $derived(results.findIndex((r) => r.journal));

	function activate(item: Item | undefined, newTab: boolean) {
		if (!item) return;
		closeModal();
		item.run(newTab);
	}

	// A lone result runs by itself, no Enter
	function oninput(e: Event & { currentTarget: HTMLInputElement }) {
		selected = 0;
		const list = e.currentTarget.value ? search(e.currentTarget.value) : [];
		if (list.length === 1) activate(list[0], false);
	}

	function onkeydown(e: KeyboardEvent) {
		// Ctrl+digit runs that row (Ctrl+Shift: as Shift+Enter); plain digits are typed
		const digit = /^(Digit|Numpad)([1-9])$/.exec(e.code)?.[2];
		if (digit && e.ctrlKey && !e.altKey) {
			e.preventDefault();
			const i = +digit - 1;
			if (results[i]) {
				selected = i;
				activate(results[i], e.shiftKey);
			}
			return;
		}
		const step =
			e.key === 'ArrowDown' || (e.ctrlKey && e.key === 'j') ? 1 :
			e.key === 'ArrowUp' || (e.ctrlKey && e.key === 'k') ? -1 : 0;
		if (step) {
			e.preventDefault();
			if (results.length) selected = (selected + step + results.length) % results.length;
		} else if (e.key === 'Enter') {
			e.preventDefault();
			activate(results[selected], e.shiftKey);
		}
	}
</script>

<Modal label="Launcher">
	{#snippet header()}
		<!-- svelte-ignore a11y_autofocus -->
		<input bind:value={query} {oninput} {onkeydown} autofocus spellcheck="false" aria-label="Search"
			role="combobox" aria-autocomplete="list" aria-controls="launcherResults" aria-expanded={results.length > 0}
			aria-activedescendant={results.length ? `launcherResult${selected}` : undefined}/>
		{#if !query}<span class="note left typing" aria-hidden="true"><span>Just start typing<br>to find something!!</span><svg viewBox="0 0 110 16"><polyline points="2 8, 108 8"/><polyline points="102 2, 108 8, 102 14"/></svg></span>{/if}
	{/snippet}
	<!-- Tips hang outside the card, beside what they're about, with hand-drawn arrows -->
	<div class="launcher">
		{#if results.length}
			<div class="rows" id="launcherResults" role="listbox" aria-label="Results">
				{#each results as item, i}
					<button id="launcherResult{i}" role="option" aria-selected={i === selected} tabindex="-1" class:selected={i === selected} onmouseenter={() => (selected = i)} onclick={() => activate(item, false)}>{#if i < 9}<span class="digit" aria-hidden="true">{i + 1}</span>{/if}{item.name}{#if item.external}{" "}<Icon name="external"/>{/if}{#if i === 3}<span class="note left row" aria-hidden="true"><span>Ctrl+4 opens this quicker!</span><svg viewBox="0 0 110 16"><polyline points="2 8, 108 8"/><polyline points="102 2, 108 8, 102 14"/></svg></span>{:else if query ? i === 0 : i === journalRow}<span class="note right row first" aria-hidden="true"><svg viewBox="0 0 110 16"><polyline points="2 8, 108 8"/><polyline points="8 2, 2 8, 8 14"/></svg><span>{#if query}Use your arrow keys &amp; Enter<br>to open something!{:else}Typing key letters of something<br>automatically opens it!{/if}</span></span>{/if}</button>
				{/each}
			</div>
		{:else if query}
			<p class="note missing" role="status"><span>Couldn't find anything ;(<br>Maybe try something else?</span></p>
		{/if}
	</div>
</Modal>

<style>
	/* The tips sit past the card's edge, so it mustn't clip (it never grows tall enough to scroll) */
	:global(dialog:has(.launcher)) {
		overflow: visible;
	}

	/* No rows (only the outside "missing" note, or nothing): cancel the .body gap so the bottom padding matches the rest */
	.launcher:not(:has(.rows)) {
		margin-top: calc(-1 * var(--m));
	}

	.launcher {
		position: relative;
	}

	.rows {
		display: flex;
		flex-direction: column;
		gap: var(--b);
	}

	button, .note, .missing {
		font: inherit;
		font-weight: 700;
	}

	button {
		position: relative;
		min-height: calc(32px + 2 * var(--m) + 2 * var(--b));
		text-align: left;
		color: var(--light3);
		font-weight: 700;
	}

	.selected {
		outline: var(--b) solid var(--blue2);
		outline-offset: 0;
	}

	/* flurry lib/digitHint.rs: faint digit just inside the top left border */
	.digit {
		position: absolute;
		top: 1.25px;
		left: 3px;
		font-size: 9px;
		font-weight: 600;
		line-height: 1;
		opacity: 0.4;
		text-shadow: none;
	}

	/* Outside the card: past the .body padding and the dialog border */
	.note {
		position: absolute;
		width: auto;
		display: flex;
		align-items: center;
		gap: var(--m);
		pointer-events: none;
		color: var(--light3);
		font-weight: 400;
		font-size: 16px;
		line-height: 1.5;
		text-shadow: inherit;
	}

	/* Frosted panel behind each tip, same as image captions (.frost in cabin.css) */
		.note:not(.missing) > span {
			background: var(--frost);
			border: var(--b) solid var(--edge);
			background-clip: padding-box;
			padding: var(--m);
		position: absolute;
		bottom: calc(100% + var(--b));
		width: max-content;
		white-space: nowrap;
							font-size: 16px;
		line-height: 1.5;
	}

	.note svg {
		flex: none;
		fill: none;
		stroke: currentColor;
		stroke-width: 2.5;
		stroke-linecap: butt;
		stroke-linejoin: miter;
		filter: drop-shadow(0 0 8px color-mix(in srgb, currentColor 60%, transparent));
	}

	.left {
		right: calc(100% + var(--b) + var(--m));
		justify-content: flex-end;
	}

	/* Text sits above its arrow, flush with the end nearest the card */
	.left > span {
		right: 2rem;
		text-align: right;
	}

	.right {
		left: calc(100% + var(--b) + var(--m));
	}

	.right > span {
		left: 2rem;
	}

	/* Arrow tip level with the digit in the row's top left */
	.row.right {
		left: calc(100% + var(--b) + var(--m) - 5px);
	}

	.row.left {
		right: calc(100% + var(--b) + var(--m) - 5px);
		top: -2px;
		align-items: flex-start;
	}

	.typing {
		font-size: 1rem;
		line-height: 1.5;
		top: 50%;
		transform: translateY(-50%);
		right: calc(100% + var(--l) + var(--b) + var(--m) - 25px);
	}

	.first {
		top: 50%;
		transform: translateY(-50%);
	}

	.missing {
		left: 0;
		right: 0;
		width: auto;
		justify-content: center;
		flex-direction: column;
		align-items: center;
		text-align: center;
		gap: 0;
		top: calc(var(--l) + var(--b) + 2 * var(--m));
		margin: 0;
	}

	.left svg, .right svg {
		flex: none;
		width: 110px;
	}

	/* No room beside the card on narrow or touch screens */
	@media (max-width: 1000px), (hover: none) and (pointer: coarse) {
		.note:not(.missing) {
			display: none;
		}
	}

	:global(.touch) .note:not(.missing) {
		display: none;
	}
</style>
