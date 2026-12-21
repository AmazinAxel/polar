<script lang="ts">
	// flurry's centered card (lib/backgroundSection.rs): a wallpaper header over the content.
	// A native modal dialog: it takes focus, keeps it inside, dims and disables the page behind.
	import { untrack, type Snippet } from 'svelte';
	import { MediaQuery } from 'svelte/reactivity';
	import { heroItems, thumb } from '#lib/config';
	import { shell, closeModal, isTouch } from '#lib/shell.svelte';
	import Icon from 'cabin/Icon.svelte';

	// top replaces the wallpaper header (e.g. a gallery)
	// label names the dialog when there's no text header (a search box, a gallery)
	let { header, top, children, label }: { header?: Snippet; top?: Snippet; children?: Snippet; label?: string } = $props();
	const id = $props.id();
	const image = $derived(heroItems[shell.hero].image);

	// Phones, tablets and narrow windows: every modal but the launcher goes full screen (borderless)
	// with a floating close diamond. Decided by the device, never by measuring, so nothing re-lays out
	// while the soft keyboard slides in.
	const mobile = new MediaQuery('(pointer: coarse), (max-width: 600px)', false);
	const launcher = $derived(shell.modal === 'launcher');
	let touchClass = $state(false);
	const full = $derived(!launcher && (mobile.current || touchClass));

	// Rendered open so a prerendered modal URL paints with it before any JS; then made modal
	const open = (dialog: HTMLDialogElement) => untrack(() => {
		touchClass = !!document.querySelector('html.touch, body.touch');
		const touch = isTouch();
		// Touch, anything but the launcher: no keyboard. The dialog itself takes focus instead of its first field
		const still = touch && !launcher;
		dialog.toggleAttribute('autofocus', still);
		if (dialog.open) dialog.close();
		dialog.showModal();
		if (still) {
			const a = document.activeElement;
			if (a instanceof HTMLElement && a !== dialog && a.matches('input, textarea, select, [contenteditable]')) {
				dialog.tabIndex = -1;
				dialog.focus({ preventScroll: true });
			}
		}
		if (!touch || !window.visualViewport) return;
		// Soft keyboard height as --kb, so a bottom-anchored card rides on top of it in one frame
		// (iOS overlays the keyboard instead of shrinking the layout; Android resizes, giving 0)
		const vv = window.visualViewport;
		const root = document.documentElement;
		let frame = 0;
		const sync = () => {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(() => {
				const kb = Math.max(0, innerHeight - vv.height - vv.offsetTop);
				root.style.setProperty('--kb', `${Math.round(kb)}px`);
			});
		};
		sync();
		vv.addEventListener('resize', sync);
		vv.addEventListener('scroll', sync);
		return () => {
			cancelAnimationFrame(frame);
			vv.removeEventListener('resize', sync);
			vv.removeEventListener('scroll', sync);
			root.style.removeProperty('--kb');
		};
	});
</script>

<!-- Esc (cancel) and clicks on the dimmed backdrop (the dialog itself, outside .body) close it -->
<dialog
	open
	{@attach open}
	class:full
	class:launcher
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
	/* Scrolls its own content when taller than the card (j/k/d/u in a modal) */
	dialog { overflow-y: auto; }
	/* Full screen: edge to edge, no border or margin */
	dialog.full {
		width: 100vw;
		max-width: none;
		height: 100dvh;
		max-height: none;
		margin: 0;
		border: none;
		inset: 0;
		overscroll-behavior: contain;
	}
	dialog.full > .body {
		min-height: 100%;
		box-sizing: border-box;
		padding-top: calc(var(--l) + env(safe-area-inset-top));
		padding-bottom: calc(var(--l) + env(safe-area-inset-bottom));
		padding-left: calc(var(--l) + env(safe-area-inset-left));
		padding-right: calc(var(--l) + env(safe-area-inset-right));
	}
	/* Touch launcher: bottom card that rides on the soft keyboard (--kb, 0 where the layout already shrinks) */
	@media (hover: none) and (pointer: coarse) {
		dialog.launcher {
			margin-bottom: calc(var(--l) + max(var(--kb, 0px), env(safe-area-inset-bottom)));
			max-height: calc(100dvh - 2 * var(--l) - max(var(--kb, 0px), env(safe-area-inset-bottom)));
		}
	}
	:global(.touch) dialog.launcher {
		margin-bottom: calc(var(--l) + max(var(--kb, 0px), env(safe-area-inset-bottom)));
		max-height: calc(100dvh - 2 * var(--l) - max(var(--kb, 0px), env(safe-area-inset-bottom)));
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
