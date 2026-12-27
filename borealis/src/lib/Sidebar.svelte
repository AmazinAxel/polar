<script lang="ts">
	// The logo and the switch between the two parts (docs, keybinds) over a list of pages (docs) or groups (keybinds): rows are li > a.button, .active the open one
	import type { Snippet } from 'svelte';
	import { page } from '$app/state';
	import Icon from 'cabin/Icon.svelte';
	import Logo from '#lib/Logo.svelte';

	// open: phones' menu, unfolded
	let { label, open = $bindable(false), children }: { label: string; open?: boolean; children: Snippet } = $props();

	const parts = [['/docs', 'Documentation', 'document'], ['/keybinds', 'Keybinds', 'keyboard']] as const;
</script>

<aside>
	<a class="logo" href="/" aria-label="Borealis home"><Logo /></a>
	<nav class="parts" aria-label="Sections">
		{#each parts as [path, name, icon]}
			{@const current = page.url.pathname.startsWith(path)}
			<a class="button" class:active={current} href={path} aria-current={current ? 'true' : undefined}><Icon name={icon} /><span>{name}</span></a>
		{/each}
	</nav>
	<!-- Phones: the list folds behind a menu button (CSS only) -->
	<input id="menu" class="sr-only" type="checkbox" bind:checked={open} />
	<label class="button" for="menu"><span class="closed">{label}</span><span class="opened">Close</span><Icon name="chevron" /></label>
	<nav aria-label={label}>{@render children()}</nav>
</aside>

<style>
	/* Scrolls on its own; padding (undone by the margin) leaves room for the logo's and text's bloom, which overflow would clip */
	aside { position: sticky; top: 0; max-height: 100dvh; overflow-y: auto; padding: var(--l); margin: calc(-1 * var(--l)); }
	/* Hover bar at the logo's foot: cabin's sits 0.15em up (text size), a different spot on the scaled svg per width */
	.logo { display: block; height: calc-size(auto, round(up, size, 1px)); /* the rows under it start on a whole pixel */ margin-bottom: var(--l); background-position: 0 100%; }
	.logo :global(svg) { display: block; width: 100%; height: auto; }

	/* The parts: boxed, with icons, unlike the page rows under them. Side by side on phones, where they fit */
	.parts { display: flex; flex-wrap: wrap; gap: var(--b); margin-bottom: var(--l); }
	.parts a { flex: 1 0 100%; display: flex; align-items: center; gap: var(--m); box-sizing: border-box; height: 42px; }
	/* Centered by its capitals, like the icons: Sora's line box sits them a pixel high */
	.parts span { text-box: trim-both cap alphabetic; }

	nav :global(ul) { margin: 0; padding: 0; list-style: none; }
	nav :global(h2) { display: flex; align-items: center; gap: var(--s); margin: var(--m) 0; font-size: 1.1rem; font-weight: 600; }
	nav :global(h2::after) { content: ''; flex: 1; border-top: var(--b) solid var(--dark4); }
	/* Rows: each in a --b transparent frame, neighbours sharing theirs (-b overlap): the gap between rows IS the frame,
	   so hover lights exactly the gap pixels at any zoom (cabin's outline would round apart from the gap). Current: .active */
	nav :global(li) { position: relative; border: var(--b) solid transparent; }
	nav :global(li + li) { margin-top: calc(-1 * var(--b)); }
	nav :global(li:hover:not(:has(li:hover))) { z-index: 1; border-color: var(--blue2); }
	nav :global(li a) { display: block; padding: var(--s) var(--m); background: none; border-color: transparent; font-weight: 400; overflow-wrap: anywhere; color: var(--light3); }
	nav :global(li a:hover) { color: var(--light1); outline: none; }
	nav :global(li a.active) { background: var(--blue3); border-color: var(--blue3); color: var(--light1); }

	/* Phones' menu button: reads as a dropdown (cabin's select chevron, flipped when open), not as another page row */
	label { display: none; justify-content: space-between; align-items: center; }
	.opened, #menu:checked + label .closed { display: none; }
	#menu:checked + label .opened { display: inline; }
	#menu:checked + label { margin-bottom: var(--m); }
	#menu:checked + label :global(.glyph) { rotate: 180deg; }
	#menu:focus-visible + label { outline: var(--b) solid var(--blue2); }

	@media (max-width: 48rem) {
		/* Page list above the page, closed off by a rule like the sidebar's group dividers */
		aside { position: static; max-height: none; overflow: visible; padding: 0 0 var(--l); margin: 0; border-bottom: var(--b) solid var(--dark4); }
		.parts { margin-bottom: var(--m); }
		.parts a { flex: 1; justify-content: center; padding-inline: 0; }
		label { display: flex; }
		#menu:not(:checked) ~ nav { display: none; }
	}
</style>
