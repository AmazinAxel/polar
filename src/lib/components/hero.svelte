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
	.scene.show > :global(:not(.dock)) { visibility: hidden; }
	.dock { position: absolute; left: var(--b); right: var(--b); bottom: var(--b); display: flex; pointer-events: none; clip-path: inset(-1rem 0 -1rem -1rem); }
	.frost { --frost: #2e3440b3; pointer-events: auto; border-width: var(--b) var(--b) 0 0; display: flex; align-items: center; gap: 0.5em; padding: var(--m) 12px; font-size: 0.875rem; cursor: default; text-align: left; max-width: calc(100% + var(--b)); flex-shrink: 0; }
	/* Sits inside the scene outline, which is its left/bottom edge: edges abut, never stack. Hover shadows fill in left/bottom over the outline */
	/* Margin trims the pin's empty side bearings, so padding and gap measure from its ink */
	.frost > :global(.glyph) { width: 1.25em; height: 1.25em; margin-inline: -0.25em; }
	.dock > .frost:is(:hover, :focus-visible) { outline: none; border-color: var(--blue2); box-shadow: calc(-1 * var(--b)) 0 var(--blue2), 0 var(--b) var(--blue2), calc(-1 * var(--b)) var(--b) var(--blue2); }
</style>

<svelte:head><link rel="preload" as="image" href={thumb(`herobanners/${image}`)} fetchpriority="high"></svelte:head>

<div class="scene" class:show={shown} style="--img: url({thumb(`herobanners/${image}`)}); --full: url(/media/herobanners/{image})">
	{@render children?.()}
	<div class="dock"><button class="frost" type="button" aria-label={shown ? `Wallpaper location: ${location}` : "Wallpaper location"} aria-expanded={shown} onpointerenter={(e) => e.pointerType === 'mouse' && (hovering = true)} onpointerleave={(e) => e.pointerType === 'mouse' && (hovering = false, dismissed = false)} onclick={toggle}><Icon name="location"/>{#if shown}<span>{location}</span>{/if}</button></div>
</div>
