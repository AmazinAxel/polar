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
		// Touch: a card that would grow to its max height goes full screen (borderless) with a floating close diamond.
		// Measured against the card max height, with .full dropped for the read so it can shrink back.
		const ro = new ResizeObserver(() => {
			const was = dialog.classList.contains('full');
			dialog.classList.remove('full');
			const max = parseFloat(getComputedStyle(dialog).maxHeight);
			const tall = dialog.querySelector<HTMLElement>('.body')!.offsetHeight >= max - 1;
			dialog.classList.toggle('full', was);
			full = tall;
		});
		ro.observe(dialog);
		ro.observe(dialog.querySelector('.body')!);
		return () => ro.disconnect();
	};
</script>

<!-- Esc (cancel) and clicks on the dimmed backdrop (the dialog itself, outside .body) close it -->
<dialog
	open
	{@attach open}
	class:full
	aria-label={label}
	aria-labelledby={!label && !top && header ? id : undefined}
	onclose={(e) => !e.currentTarget.open && closeModal()}
	oncancel={(e) => { e.preventDefault(); closeModal(); }}
	onclick={(e) => e.target === e.currentTarget && closeModal()}
>
	<div class="body">
		{#if top}
			{@render top()}
		{:else if header}
			<div class="scene" {id} style="--img: url({thumb(`herobanners/${image}`)})">
				{@render header()}
			</div>
		{/if}
		{@render children?.()}
		{#if full}
			<button class="close" aria-label="Close" onclick={closeModal}><Icon name="left"/></button>
		{/if}
	</div>
</dialog>


<style>
	/* Full screen: edge to edge, no border or margin */
	/* Scrolls its own content when taller than the card (j/k/d/u in a modal) */
	dialog { overflow-y: auto; }
	dialog.full {
		width: 100vw;
		max-width: none;
		height: 100dvh;
		max-height: none;
		margin: 0;
		border: none;
	}
	/* Action buttons go right, clear of the diamond at the bottom left */
	dialog.full :global(nav) { text-align: right; justify-content: flex-end; }
	dialog.full :global(form > button:last-child) { align-self: flex-end; }
	/* Floating diamond, bottom left, under the thumb. A button-sized 42px box (so its tips line up with
	   a 42px button beside it and with the --l inset) holding the rotated square as ::before.
	   Last child of .body, pulled up over the row above (42px + .body gap): sticky inside .body,
	   so on overscroll it stays with the content instead of past its end */
	.close {
		position: sticky;
		bottom: calc(var(--l) + env(safe-area-inset-bottom));
		z-index: 2;
		align-self: flex-start;
		margin-top: calc(-42px - var(--m));
		display: grid;
		place-items: center;
		width: 42px;
		height: 42px;
		padding: 0;
		background: none;
		border: none;
	}
	.close:hover { outline: none; }
	.close::before {
		content: "";
		position: absolute;
		inset: 0;
		margin: auto;
		width: calc(42px / 1.4142);
		height: calc(42px / 1.4142);
		box-sizing: border-box;
		background: var(--dark1);
		border: var(--b) solid var(--blue3);
		transform: rotate(45deg);
	}
	.close :global(.glyph) { position: relative; width: 1.25em; height: 1.25em; }
</style>
