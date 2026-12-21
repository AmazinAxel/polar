<script lang="ts">
	import { page } from '$app/state';
	import { href } from '#lib/href.ts';
	import Logo from '#lib/Logo.svelte';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();

	const name = (p: string) => p[0].toUpperCase() + p.slice(1);
	// sidebar: one list per project, apps split off under a Modules label; later projects get a name label
	const groups = $derived(Object.values(Object.groupBy(data.nav, (p) => `${p.project}/${p.section === 'Apps'}`)));
	const i = $derived(data.nav.findIndex((p) => href(p) === href(data.doc)));
	const prev = $derived(data.nav[i - 1]);
	const next = $derived(data.nav[i + 1]);
</script>

<svelte:head><title>{data.doc.title} · {name(data.doc.project)} docs</title></svelte:head>

<div class="docs">
	<aside>
		<a class="logo" href="/" aria-label="Borealis home"><Logo /></a>
		<input id="pagesToggle" class="sr" type="checkbox" />
		<label class="toggle button" for="pagesToggle"><span class="closed">Pages</span><span class="opened">Close</span><svg class="glyph" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path fill="currentColor" d="M1 5.4142L2.4142 4L8 9.5858L13.5858 4L15 5.4142L8 12.4142Z"/></svg></label>
		<nav aria-label="Docs">
			{#each groups as items, gi (gi)}
				{#if items?.[0].section === 'Apps'}<h2 class="label">Modules</h2>{:else if gi}<h2 class="label">{name(items?.[0].project ?? '')}</h2>{/if}
				<ul>
					{#each items ?? [] as p (href(p))}
						{@const cur = href(p) === page.url.pathname}
						<li><a class="button" class:active={cur} href={href(p)} aria-current={cur ? 'page' : undefined}>{p.title}</a></li>
					{/each}
				</ul>
			{/each}
		</nav>
	</aside>

	<article>
		{@html data.doc.html}
		<nav class="pager" aria-label="Pages">
			{#if prev}<a class="button" href={href(prev)} rel="prev"><svg class="glyph" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path fill="currentColor" d="M8 1L1 8L8 15L9.4142 13.5858L4.8284 9H15V7H4.8284L9.4142 2.4142Z"/></svg>{prev.title}</a>{:else}<span></span>{/if}
			{#if next}<a class="button" href={href(next)} rel="next">{next.title}<svg class="glyph" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path fill="currentColor" d="M8 1L15 8L8 15L6.5858 13.5858L11.1716 9H1V7H11.1716L6.5858 2.4142Z"/></svg></a>{/if}
		</nav>
	</article>
</div>

<style>
	:global(#content:has(.docs)) { max-width: 82rem; }

	.docs { display: grid; grid-template-columns: 14rem minmax(0, 1fr); gap: calc(var(--l) * 2); align-items: start; }
	.docs { display: grid; grid-template-columns: 14rem minmax(0, 1fr); gap: calc(var(--l) * 2); align-items: start; }
	/* scrolls on its own; padding (undone by the margin) leaves room for the logo and text bloom, which overflow would clip */
	aside { position: sticky; top: 0; max-height: 100dvh; overflow-y: auto; box-sizing: border-box; padding: var(--l); margin: calc(var(--l) * -1); }
	/* hover bar at the logo's foot: cabin offsets it 0.15em up (text size), which lands at a different spot on the scaled svg per width */
	.logo { display: block; margin-bottom: var(--l); background-image: none; background-position: 0 100%; }
	.logo :global(svg) { width: 100%; height: auto; display: block; }

	ul { list-style: none; margin: 0; padding: 0; }
	.label { display: flex; align-items: center; gap: var(--s); margin: var(--m) 0; font-size: 1.1rem; font-weight: 600; color: var(--light4, var(--light3)); }
	.label::after { content: ""; flex: 1; border-top: var(--b) solid var(--dark4); }
	/* rows: cabin buttons without the frame --b apart so the cabin hover outline meets the next row, current one .active (blue3 fill) */
	/* each row sits in a --b transparent frame, neighbors share theirs (-b overlap): the gap between rows IS the frame,
	   so hover lights exactly the gap pixels at any zoom (cabin outline would round apart from the gap) */
	aside li { position: relative; border: var(--b) solid transparent; }
	aside li + li { margin-top: calc(var(--b) * -1); }
	aside li:hover { z-index: 1; border-color: var(--blue2); }
	aside li a { display: block; padding: var(--s) var(--m); background: none; border-color: transparent; font-weight: 400; overflow-wrap: anywhere; color: var(--light3); }
	aside li a:hover { color: var(--light1); outline: none; }
	aside li a.active { background: var(--blue3); border-color: var(--blue3); color: var(--light1); }

	/* mobile menu button: reads as a dropdown (cabin select chevron, flipped when open), not as another page row */
	.toggle { display: none; width: 100%; box-sizing: border-box; text-align: left; }
	.toggle .glyph { flex: none; }
	.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
	#pagesToggle:checked + .toggle { margin-bottom: var(--m); }
	#pagesToggle:focus-visible + .toggle { outline: var(--b) solid var(--blue2); }
	.toggle .opened, #pagesToggle:checked + .toggle .closed { display: none; }
	#pagesToggle:checked + .toggle .opened { display: inline; }
	#pagesToggle:checked + .toggle .glyph { rotate: 180deg; }

	article { min-width: 0; }
	/* headings: journal's ribbonAnchor (link inside the heading, "# " prefix in blue3) */
	/* inline link inside the heading so the hover bar follows each wrapped line */
	article :global(a.ribbonAnchor::before) { content: '# '; color: var(--blue3); }
	article :global(:is(h1, h2, h3, h4)) { margin: 2.5rem 0 var(--m); scroll-margin-top: var(--l); }
	article :global(:is(h3, h4)) { margin-top: 2rem; }
	article > :global(:first-child), article > :global(:first-child :is(h1, h2, h3, h4)) { margin-top: 0; }
	article :global(table) { border-collapse: collapse; width: 100%; display: block; overflow-x: auto; }
	article :global(:is(th, td)) { border: var(--b) solid var(--dark4); padding: var(--s) var(--m); text-align: left; }
	article :global(pre) { overflow-x: auto; }
	/* plain screenshots: ![alt](name.avif); a paragraph of several sits them side by side */
	article :global(p:has(> img.shot)) { display: flex; flex-wrap: wrap; gap: var(--m); align-items: flex-start; justify-content: center; }
	article :global(img.shot) { display: block; max-width: min(100%, 28rem); max-height: min(36rem, 70vh); width: auto; height: auto; object-fit: contain; filter: drop-shadow(0 0.5rem 1.5rem rgb(0 0 0 / 0.45)); }
	article :global(img.shot.wide) { max-width: 100%; max-height: 80vh; }
	article :global(:is(pre, code)) { text-shadow: none; }
	/* syntax highlighting (shiki css-variables theme): tokens mapped to the cabin palette; pre keeps cabin's own background */
	article :global(pre.shiki) { background: var(--dark2) !important; color: var(--light1) !important; }
	article { --shiki-foreground: var(--light1); --shiki-background: var(--dark2); --shiki-token-keyword: var(--purple); --shiki-token-string: var(--green); --shiki-token-string-expression: var(--green); --shiki-token-constant: var(--yellow); --shiki-token-function: var(--blue1); --shiki-token-parameter: var(--light1); --shiki-token-punctuation: var(--light3); --shiki-token-comment: var(--light3); --shiki-token-link: var(--blue2); }
	article :global(.shiki [style*="token-comment"]) { font-style: italic; }
	/* code inside links: link color, and the bar drawn over the code chip (its background hid the link's) */
	article :global(a code) { color: inherit; }
	article :global(a:has(code)) { filter: none; }
	article :global(a:is(:hover, :focus-visible) code), article :global(:is(p, li) a code) { box-decoration-break: clone; -webkit-box-decoration-break: clone; background: linear-gradient(var(--blue3), var(--blue3)) 0 calc(100% - 0.15em) / 100% var(--b) no-repeat, var(--dark2); }


	.pager { display: flex; justify-content: space-between; gap: var(--m); margin-top: calc(var(--l) * 2); }
	.pager a { display: inline-flex; align-items: center; gap: var(--m); }
	.pager .glyph { flex: none; }

	@media (max-width: 48rem) {
		.docs { grid-template-columns: minmax(0, 1fr); gap: var(--l); }
		/* nav above the page: a rule like the sidebar's group dividers closes it off */
		aside { position: static; max-height: none; overflow: visible; padding: 0 0 var(--l); margin: 0; border-bottom: var(--b) solid var(--dark4); }
		.toggle { display: flex; justify-content: space-between; align-items: center; }
		#pagesToggle:not(:checked) ~ nav { display: none; }
	}
</style>
