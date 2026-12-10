<script lang="ts">
	import { page } from '$app/state';
	import { otherShowcases, minecraftServers, launcherDefaults } from '#lib/config';
	import { closeModal, toggleModal, openProject, randomHero } from '#lib/shell.svelte';
	import Modal from './Modal.svelte';
	import Icon from './Icon.svelte';

	// external: opens in a new tab, marked with the external arrow
	type Item = { name: string; run: (newTab: boolean) => void; external?: boolean };

	const open = (url: string) => () => window.open(url, '_blank', 'noopener');

	const items: Item[] = $derived([
		{ name: 'Go to Minecraft server projects', run: () => document.getElementById('mc')?.scrollIntoView() },
		{ name: 'Go to my other projects', run: () => document.getElementById('projects')?.scrollIntoView() },
		{ name: 'Contact me', run: () => toggleModal('contact') },
		{ name: 'MC small text converter', run: () => toggleModal('textconverter') },
		{ name: 'MC emoji picker', run: () => toggleModal('emojipicker') },
		{ name: 'My journal', run: open('https://journal.amazinaxel.com'), external: true },
		{ name: 'Site source', run: open('https://github.com/AmazinAxel/polar'), external: true },
		{ name: 'Playboard Discord server', run: open('https://discord.playboardmc.com'), external: true },
		...otherShowcases.map((p, i) => ({ name: p.title, run: () => openProject(i) })),
		...minecraftServers.flatMap((s) =>
			s.links.map((l) => ({ name: l.launcher, run: open(l.href), external: true }))),
		{ name: 'Random wallpaper', run: randomHero },
		{ name: 'Site keybinds', run: () => toggleModal('keybinds') },
		{ name: 'Borealis keybinds', run: () => toggleModal('borealis') },
		{ name: 'Snowboard keyboard layout', run: () => toggleModal('snowboard') },
		...(page.data.journal as { title: string; url: string }[]).map((e) => ({ name: e.title, run: open(e.url), external: true })),
	]);

	// flurry launcher (lib/searchDialog.rs, lib/apps.rs query), but matching from any word: any
	// case, names starting with it first, then shortest, five at most. Empty: the defaults.
	const starts = (i: Item, q: string) => i.name.toLowerCase().startsWith(q.toLowerCase());
	const search = (q: string): Item[] =>
		q
			? items.filter((i) => ` ${i.name.toLowerCase()}`.includes(` ${q.toLowerCase()}`))
				.sort((a, b) => Number(starts(b, q)) - Number(starts(a, q)) || a.name.length - b.name.length).slice(0, 5)
			: launcherDefaults.map((n) => items.find((i) => i.name === n)).filter((i): i is Item => !!i);

	let query = $state('');
	let selected = $state(0);
	const results = $derived(search(query));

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
	{/snippet}
	{#if results.length}
		<div class="rows" id="launcherResults" role="listbox" aria-label="Results">
			{#each results as item, i}
				<button id="launcherResult{i}" role="option" aria-selected={i === selected} tabindex="-1" class:selected={i === selected} onmouseenter={() => (selected = i)} onclick={() => activate(item, false)}>{item.name}{#if item.external}{" "}<Icon name="external"/>{/if}</button>
			{/each}
		</div>
	{/if}
</Modal>

<style>
	.rows {
		display: flex;
		flex-direction: column;
		gap: var(--b);
	}

	button {
		min-height: calc(32px + 2 * var(--m) + 2 * var(--b));
		text-align: left;
		color: var(--light3);
		font-weight: 700;
	}

	.selected {
		outline: var(--b) solid var(--blue2);
		outline-offset: 0;
	}
</style>
