<script lang="ts">
	// The frame of every page on every site: cabin's look and fonts, skip link, the page column, the footer
	import type { Snippet } from 'svelte';
	import { version } from '$app/env';
	import { sora, iosevka } from './fonts.ts';
	import './css/cabin.css';
	import './faces.css';

	let { since, source = 'https://github.com/AmazinAxel/polar', width, mono = false, before, links, children }: {
		since?: number; // first year in the copyright
		source?: string; // the footer's "Generated" link: where this site is built from
		width?: string; // page column (#content) width, default 60rem
		mono?: boolean; // the page shows code: preload Iosevka too
		before?: Snippet; // between the skip link and the page (e.g. a shell around it)
		links?: Snippet; // the footer's right side
		children: Snippet;
	} = $props();

	// Font preloads, server-side only (the client never needs them, nor the data URIs of inlined fonts: cabin/vite.js)
	const preloads = $derived(import.meta.env.SSR ? [sora, mono ? iosevka : ''].filter((url) => url && !url.startsWith('data:')) : []);
	// version is the build date (cabin/vite.js), "MM/DD/YYYY HH:MM TZ"
	const year = version.slice(6, 10);
</script>

<svelte:head>
	{#each preloads as href}<link rel="preload" as="font" type="font/woff2" {href} crossorigin="anonymous" />{/each}
</svelte:head>

<a id="skipToContent" href="#content">Skip to content</a>
{@render before?.()}
<main id="content" style:--page={width}>{@render children()}</main>
<footer style:--page={width}>
	<div>
		<p>&copy;{since ? `${since}-` : ''}{year} • AmazinAxel/Alec</p>
		<a href={source} target="_blank" rel="noopener noreferrer">Generated {version}</a>
	</div>
	{@render links?.()}
</footer>
