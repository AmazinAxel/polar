<script lang="ts">
	import { page } from '$app/state';
	import Icon from 'cabin/Icon.svelte';
	import { href } from '#lib/href';
	import Logo from '#lib/Logo.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const name = (p: string) => p[0].toUpperCase() + p.slice(1);
	// Sidebar: one list per project, its apps split off under Modules; later projects get a name label
	const groups = $derived(Object.values(Object.groupBy(data.nav, (p) => `${p.project}/${p.section === 'Apps'}`)) as (typeof data.nav)[]);
	const i = $derived(data.nav.findIndex((p) => href(p) === href(data.doc)));
	const prev = $derived(data.nav[i - 1]);
	const next = $derived(data.nav[i + 1]);
</script>

<div class="docs">
	<aside>
		<a class="logo" href="/" aria-label="Borealis home"><Logo /></a>
		<!-- Phones: the page list folds behind a menu button (CSS only) -->
		<input id="menu" class="sr-only" type="checkbox" />
		<label class="button" for="menu"><span class="closed">Pages</span><span class="opened">Close</span><Icon name="chevron" /></label>
		<nav aria-label="Docs">
			<ul><li><a class="button" href="/keybinds">Keybinds</a></li></ul>
			{#each groups as items, gi (gi)}
				{#if items[0].section === 'Apps'}<h2>Modules</h2>{:else if gi}<h2>{name(items[0].project)}</h2>{/if}
				<ul>
					{#each items as p (href(p))}
						{@const current = href(p) === page.url.pathname}
						<li><a class="button" class:active={current} href={href(p)} aria-current={current ? 'page' : undefined}>{p.title}</a></li>
					{/each}
				</ul>
			{/each}
		</nav>
	</aside>

	<article>
		{@html data.doc.html}
		<nav class="pager" aria-label="Pages">
			{#if prev}<a class="button" href={href(prev)} rel="prev"><Icon name="left" />{prev.title}</a>{:else}<span></span>{/if}
			{#if next}<a class="button" href={href(next)} rel="next">{next.title}<Icon name="right" /></a>{/if}
		</nav>
	</article>
</div>

<style>
	.docs { display: grid; grid-template-columns: 14rem minmax(0, 1fr); gap: calc(2 * var(--l)); align-items: start; }

	/* Scrolls on its own; padding (undone by the margin) leaves room for the logo's and text's bloom, which overflow would clip */
	aside { position: sticky; top: 0; max-height: 100dvh; overflow-y: auto; padding: var(--l); margin: calc(-1 * var(--l)); }
	/* Hover bar at the logo's foot: cabin's sits 0.15em up (text size), a different spot on the scaled svg per width */
	.logo { display: block; margin-bottom: var(--l); background-position: 0 100%; }
	.logo :global(svg) { display: block; width: 100%; height: auto; }

	ul { margin: 0; padding: 0; list-style: none; }
	h2 { display: flex; align-items: center; gap: var(--s); margin: var(--m) 0; font-size: 1.1rem; font-weight: 600; }
	h2::after { content: ''; flex: 1; border-top: var(--b) solid var(--dark4); }
	/* Rows: each in a --b transparent frame, neighbours sharing theirs (-b overlap): the gap between rows IS the frame,
	   so hover lights exactly the gap pixels at any zoom (cabin's outline would round apart from the gap). Current: .active */
	li { position: relative; border: var(--b) solid transparent; }
	li + li { margin-top: calc(-1 * var(--b)); }
	li:hover { z-index: 1; border-color: var(--blue2); }
	li a { display: block; padding: var(--s) var(--m); background: none; border-color: transparent; font-weight: 400; overflow-wrap: anywhere; color: var(--light3); }
	li a:hover { color: var(--light1); outline: none; }
	li a.active { background: var(--blue3); border-color: var(--blue3); color: var(--light1); }

	/* Phones' menu button: reads as a dropdown (cabin's select chevron, flipped when open), not as another page row */
	label { display: none; justify-content: space-between; align-items: center; }
	.opened, #menu:checked + label .closed { display: none; }
	#menu:checked + label .opened { display: inline; }
	#menu:checked + label { margin-bottom: var(--m); }
	#menu:checked + label :global(.glyph) { rotate: 180deg; }
	#menu:focus-visible + label { outline: var(--b) solid var(--blue2); }

	article { min-width: 0; }
	/* Headings: the journal's ribbonAnchor, an inline link inside so the hover bar follows each wrapped line */
	article :global(.ribbonAnchor::before) { content: '# '; color: var(--blue3); }
	article :global(:is(h1, h2, h3, h4)) { margin: 2.5rem 0 var(--m); scroll-margin-top: var(--l); }
	article :global(:is(h3, h4)) { margin-top: 2rem; }
	article > :global(:first-child) { margin-top: 0; }
	article :global(table) { display: block; overflow-x: auto; border-collapse: collapse; }
	article :global(:is(th, td)) { padding: var(--s) var(--m); border: var(--b) solid var(--dark4); text-align: left; }
	/* Long inline code in prose (paths, URLs) wraps instead of widening the page; tables scroll instead */
	article :global(:is(p, li) > code) { overflow-wrap: anywhere; }
	/* Screenshots (docs.ts): a paragraph of several sits them side by side */
	article :global(p:has(> img.shot)) { display: flex; flex-wrap: wrap; gap: var(--m); align-items: flex-start; justify-content: center; }
	/* Width from the file (--w, --r: docs.ts) within the max width and height, so it takes its final size before loading */
	article :global(img.shot) { width: min(100%, 28rem, var(--w), min(36rem, 70vh) * var(--r)); height: auto; filter: drop-shadow(0 0.5rem 1.5rem rgb(0 0 0 / 0.45)); }
	article :global(img.shot.wide) { width: min(100%, var(--w), 80vh * var(--r)); }

	/* Code: no bloom; highlighted tokens (docs.ts classes) in the cabin palette */
	article :global(:is(pre, code)) { text-shadow: none; }
	article :global(.shiki .k) { color: var(--purple); }
	article :global(.shiki .s) { color: var(--green); }
	article :global(.shiki .c) { color: var(--yellow); }
	article :global(.shiki .f) { color: var(--blue1); }
	article :global(.shiki :is(.u, .m)) { color: var(--light3); }
	article :global(.shiki .m) { font-style: italic; }
	article :global(.shiki .l) { color: var(--blue2); }
	/* Code inside links: link color, and the bar drawn over the code chip (its background hid the link's) */
	article :global(a code) { color: inherit; }
	article :global(a:has(code)) { filter: none; }
	article :global(a:is(:hover, :focus-visible) code), article :global(:is(p, li) a code) { -webkit-box-decoration-break: clone; box-decoration-break: clone; background: linear-gradient(var(--blue3), var(--blue3)) 0 calc(100% - 0.15em) / 100% var(--b) no-repeat, var(--dark2); }

	.pager { display: flex; justify-content: space-between; gap: var(--m); margin-top: calc(2 * var(--l)); }
	.pager a { display: inline-flex; align-items: center; gap: var(--m); }

	@media (max-width: 48rem) {
		.docs { grid-template-columns: minmax(0, 1fr); gap: var(--l); }
		/* Page list above the page, closed off by a rule like the sidebar's group dividers */
		aside { position: static; max-height: none; overflow: visible; padding: 0 0 var(--l); margin: 0; border-bottom: var(--b) solid var(--dark4); }
		label { display: flex; }
		#menu:not(:checked) ~ nav { display: none; }
	}
</style>
