<script lang="ts">
	import { page } from '$app/state';
	import type { LayoutProps } from './$types';

	const site = 'https://borealis.amazinaxel.com';
	const description = 'Opinionated NixOS flake for power users!';
	const doc = $derived((page.data as { doc?: { title: string; project: string } }).doc);
	const title = $derived(doc ? `${doc.title} · ${doc.project[0].toUpperCase()}${doc.project.slice(1)} docs` : 'Borealis');

	let { data, children }: LayoutProps = $props();
	// docs pages: link the shown project's repo, top right like the journal's RSS link
	const project = $derived((page.data as { doc?: { project: string } }).doc?.project);
</script>

<svelte:head>
	<meta name="description" content={description} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="Borealis" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={site + page.url.pathname} />
	<meta property="og:image" content="{site}/og.jpg" />
	<meta property="og:image:type" content="image/jpeg" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="theme-color" content="#2e3440" />
</svelte:head>

<a id="skipToContent" href="#content">Skip to content</a>

<main id="content">{@render children()}</main>

<footer>
	<div>
		<p>&copy;{new Date().getFullYear()} • AmazinAxel/Alec</p>
		<a href="https://github.com/AmazinAxel/borealis-site" target="_blank" rel="noopener noreferrer">Generated {data.date}</a>
	</div>
	{#if project}
		<div id="footerLinks">
			<a href="https://github.com/AmazinAxel/{project}" target="_blank" rel="noopener noreferrer">Source <svg class="glyph" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path fill="currentColor" d="M5 1H15V11H13V4.4142L2.4142 15L1 13.5858L11.5858 3H5Z"/></svg></a>
		</div>
	{/if}
</footer>

<style>
	/* docs: footer as wide as the docs page (its 82rem #content minus padding) */
	:global(body:has(.docs) footer) { max-width: calc(82rem - var(--l) * 2); }
	/* footer pinned to the bottom even on short pages: main takes the leftover height */
	:global(body) { display: flex; flex-direction: column; min-height: 100dvh; margin-block: 0; box-sizing: border-box; }
	#content { flex: 1 0 auto; width: 100%; }
	footer { flex-shrink: 0; }
	#footerLinks { display: flex; gap: var(--m); height: min-content; }
</style>
