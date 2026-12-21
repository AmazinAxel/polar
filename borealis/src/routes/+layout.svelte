<script lang="ts">
	import { page } from '$app/state';
	import Page from 'cabin/Page.svelte';
	import Icon from 'cabin/Icon.svelte';

	let { children } = $props();

	const site = 'https://borealis.amazinaxel.com';
	// A page's own title and description (its load): the docs' doc, or title + about
	const own = $derived(page.data as { title?: string; about?: string });
	const description = $derived(own.about ?? 'Opinionated NixOS flake for power users!');
	const doc = $derived((page.data as { doc?: { title: string; project: string; code: boolean } }).doc);
	const title = $derived(doc ? `${doc.title} · ${doc.project[0].toUpperCase()}${doc.project.slice(1)} docs` : own.title ? `${own.title} · Borealis` : 'Borealis');
	// Pages are separate documents (no client router): Chrome prerenders a link's page while it is hovered
	// or pressed, so following it is instant
	const speculation = '<script type="speculationrules">{"prerender":[{"where":{"href_matches":"/*"},"eagerness":"moderate"}]}</' + 'script>';
</script>

<svelte:head>
	<title>{title}</title>
	<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
	<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
	<meta name="description" content={description} />
	<meta name="theme-color" content="#2e3440" />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="Borealis" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={site + page.url.pathname} />
	<meta property="og:image" content="{site}/og.jpg" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
	{@html speculation}
</svelte:head>

<!-- docs, keybinds: a wider column for the sidebar or the board, Iosevka preloaded where there is code -->
<Page source="https://github.com/AmazinAxel/polar/tree/main/borealis" width={doc || own.title ? '82rem' : undefined} mono={doc?.code ?? !!own.title}>
	{@render children()}
	{#snippet links()}
		{#if doc}<a href="https://github.com/AmazinAxel/{doc.project}" target="_blank" rel="noopener noreferrer">Source <Icon name="external"/></a>{/if}
	{/snippet}
</Page>
