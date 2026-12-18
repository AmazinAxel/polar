<script lang="ts">
	// flurry's centered card (lib/backgroundSection.rs): a wallpaper header over the content.
	// A native modal dialog: it takes focus, keeps it inside, dims and disables the page behind.
	import type { Snippet } from 'svelte';
	import { heroItems, thumb } from '#lib/config';
	import { shell, closeModal, touch } from '#lib/shell.svelte';
	import Icon from './Icon.svelte';

	// top replaces the wallpaper header (e.g. a gallery)
	// label names the dialog when there's no text header (a search box, a gallery)
	let { header, top, children, label }: { header?: Snippet; top?: Snippet; children?: Snippet; label?: string } = $props();
	const id = $props.id();
	let full = $state(false);
	const image = $derived(heroItems[shell.hero].image);

	// Rendered open so a prerendered modal URL paints with it before any JS; then made modal
	const open = (dialog: HTMLDialogElement) => {
		if (dialog.open) dialog.close();
		dialog.showModal();
		if (!touch) return;
		// Touch: a card grown to its max height has its backdrop squeezed off screen, so it gets a back button
		const ro = new ResizeObserver(() => (full = dialog.offsetHeight >= parseFloat(getComputedStyle(dialog).maxHeight) - 1));
		ro.observe(dialog);
		ro.observe(dialog.querySelector('.body')!);
		return () => ro.disconnect();
	};
</script>

<!-- Esc (cancel) and clicks on the dimmed backdrop (the dialog itself, outside .body) close it -->
<dialog
	open
	{@attach open}
	aria-label={label}
	aria-labelledby={!label && !top && header ? id : undefined}
	onclose={(e) => !e.currentTarget.open && closeModal()}
	oncancel={(e) => { e.preventDefault(); closeModal(); }}
	onclick={(e) => e.target === e.currentTarget && closeModal()}
>
	{#if full}
		<button class="back" onclick={closeModal}><Icon name="left"/> Back</button>
	{/if}
	<div class="body">
		{#if top}
			{@render top()}
		{:else if header}
			<div class="scene" {id} style="--img: url({thumb(`herobanners/${image}`)})">
				{@render header()}
			</div>
		{/if}
		{@render children?.()}
	</div>
</dialog>


<style>
	/* Pinned to the top while the card scrolls */
	.back {
		position: sticky;
		top: 0;
		z-index: 2;
		display: flex;
		align-items: center;
		gap: var(--s);
		width: 100%;
		text-align: left;
		background: var(--dark1);
		border: none;
		/* same --l inset as the .body content below it, so text lines up with it */
		padding: var(--l) var(--l) 0;
	}
	.back :global(.glyph) { width: 1.25em; height: 1.25em; }
</style>
