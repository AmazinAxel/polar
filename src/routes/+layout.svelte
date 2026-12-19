<script lang="ts">
	import { page } from '$app/state';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
	const links = [['/', 'Home'], ['/docs/borealis', 'Borealis'], ['/docs/flurry', 'Flurry']];
</script>

<a id="skipToContent" href="#content">Skip to content</a>

<nav class="buttons">
	{#each links as [href, label] (href)}
		<a class="button" {href} class:active={href === '/' ? page.url.pathname === '/' : page.url.pathname.startsWith(href)}>{label}</a>
	{/each}
</nav>

<main id="content">{@render children()}</main>

<footer>
	<p>&copy;{new Date().getFullYear()} • AmazinAxel/Alec</p>
	<a href="https://github.com/AmazinAxel/borealis-site" target="_blank" rel="noopener noreferrer">Source</a>
</footer>

<style>
	nav { width: 100%; max-width: 60rem; margin: 0 auto; padding: var(--l) var(--l) 0; }
</style>
