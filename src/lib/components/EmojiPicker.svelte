<script lang="ts">
	import { notify, isTouch } from '#lib/shell.svelte';
	import { allChars, searchableChars } from '#lib/emojis';
	import MoreInfo from '#lib/components/moreInfo.svelte';
	import Modal from './Modal.svelte';
	import Fuse from 'fuse.js';

	const iconList = [...allChars].filter((v) => v != '\n');
	function copy(event: Event) {
		const char = (event.target as HTMLElement).innerText;
		navigator.clipboard.writeText(char);
		notify('Copied', char);
	}

	const formattedSearchableChars = Object.entries(searchableChars).map(([char, desc]) => ({ char, desc }));

	const fuse = new Fuse(formattedSearchableChars, {
		keys: ['desc'],
		threshold: 0.9
	});

	function searchCharacters(query: string) {
		if (!query.trim()) return [];
		return fuse.search(query);
	}

	let ready = $state(false);
	$effect(() => { document.fonts.load('1em Monocraft').finally(() => (ready = true)); });

	let query = $state('');
	let results = $derived(searchCharacters(query).map((r) => r.item.char));
	let showSearchResults = $derived(!!query.trim());

	let searchInput: HTMLInputElement;
	$effect(() => { if (!isTouch()) searchInput.focus(); });
</script>
<style>
	@font-face {
		font-family: 'Monocraft';
		src: url(../fonts/monocraft-picker.woff2) format('woff2'); /* scripts/fonts.sh: just these characters */
		font-display: block;
	}
	.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(3rem, 1fr)); gap: var(--s); max-height: 50vh; overflow-y: auto; }
	.grid button { font-family: 'Monocraft'; }
	/* Glyphs hidden until Monocraft is in, so they never reflow from a fallback font: no layout shift */
	.grid:not(.ready) button { visibility: hidden; }
	.field, label { display: flex; align-items: center; gap: var(--m); }
</style>

<Modal>
	{#snippet header()}MC emoji picker{/snippet}
	<div class="field"><label>
		<MoreInfo>Search{#snippet tip()}Search feature only available for some common characters{/snippet}</MoreInfo>
		<input type="text" name="search" bind:this={searchInput} bind:value={query}></label>
	</div>
	<div class="grid" class:ready>
		{#each showSearchResults ? results : iconList as icon}
			<button onclick={copy}>{icon}</button>
		{/each}
	</div>
</Modal>
