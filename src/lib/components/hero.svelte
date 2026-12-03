<script lang="ts">
	import Icon from '#lib/components/Icon.svelte';
	import { heroItems, thumb } from '#lib/config';
	import { shell } from '#lib/shell.svelte';
	let { children } = $props();

	const { location, image } = $derived(heroItems[shell.hero]);
	let hovering = $state(false);
	let pinned = $state(false);
	let dismissed = $state(false);
	const shown = $derived(pinned || (hovering && !dismissed));
	function toggle() {
		if (pinned) { pinned = false; dismissed = true; }
		else pinned = true;
	}
</script>
<style>
	.scene { display: grid; place-content: center; text-align: center;
		padding: 4rem 1rem;
		grid-template-columns: min(100%, 60rem); }
	.scene > :global(*) { grid-row: 2; }
	.scene :global(h1) { margin: 0; }
	/* Blurred: the small copy. Shown sharp: the full image, over the small one until it loads */
	.scene.show::before, .scene.show::after { filter: none; background: var(--full) center/cover, var(--img) center/cover; }
	.scene.show > :global(:not(.frost)) { visibility: hidden; }
	.scene.show > .frost > :global(:first-child) { margin-right: 0.5rem; }
	.frost { --frost: #2e3440b3; text-shadow: 0 1px 2px #000a; position: absolute; left: 0; bottom: 0; border-color: transparent; padding: var(--s) var(--m); font-size: 0.8rem; cursor: default; text-align: center; font-weight: inherit; max-width: 100%; }
	/* Top/right edge drawn inside the padding box's left/bottom, so its corners stop at the scene outline (which shows through the transparent left/bottom borders) instead of mitering over it */
	.frost::before { content: ""; position: absolute; inset: calc(-1 * var(--b)) calc(-1 * var(--b)) 0 0; border: var(--b) solid var(--edge); border-left: 0; border-bottom: 0; pointer-events: none; }
	.scene > .frost:is(:hover, :focus-visible) { outline-offset: calc(-1 * var(--b)); }
	.frost:is(:hover, :focus-visible)::before { display: none; }
</style>

<svelte:head><link rel="preload" as="image" href={thumb(`herobanners/${image}`)} fetchpriority="high"></svelte:head>

<div class="scene" class:show={shown} style="--img: url({thumb(`herobanners/${image}`)}); --full: url(/media/herobanners/{image})">
	{@render children?.()}
	<button class="frost" type="button" aria-label={shown ? `Wallpaper location: ${location}` : "Wallpaper location"} aria-expanded={shown} onpointerenter={(e) => e.pointerType === 'mouse' && (hovering = true)} onpointerleave={(e) => e.pointerType === 'mouse' && (hovering = false, dismissed = false)} onclick={toggle}><Icon name="location"/>{#if shown} {location}{/if}</button>
</div>
