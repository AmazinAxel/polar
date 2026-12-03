<script lang="ts">
	// flurry's centered card (lib/backgroundSection.rs): a wallpaper header over the content.
	// A native modal dialog: it takes focus, keeps it inside, dims and disables the page behind.
	import type { Snippet } from 'svelte';
	import { heroItems, thumb } from '#lib/config';
	import { shell, closeModal } from '#lib/shell.svelte';

	// top replaces the wallpaper header (e.g. a gallery); width widens the card for big content
	// label names the dialog when there's no text header (a search box, a gallery)
	let { header, top, children, width = '500px', label }: { header?: Snippet; top?: Snippet; children?: Snippet; width?: string; label?: string } = $props();
	const id = $props.id();
	const image = $derived(heroItems[shell.hero].image);

	// Rendered open so a prerendered modal URL paints with it before any JS; then made modal
	const open = (dialog: HTMLDialogElement) => {
		if (dialog.open) dialog.close();
		dialog.showModal();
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
	style="width: min({width}, calc(100vw - 2 * var(--l)))"
>
	<!-- Works without JS: closes the dialog natively, then the close event syncs shell state -->
	<form method="dialog"><button class="x" aria-label="Close">×</button></form>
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
	/* Close button (.x), header .scene and .body: cabin. The header leaves room for the × */
	.scene { padding-right: var(--m); }
</style>
