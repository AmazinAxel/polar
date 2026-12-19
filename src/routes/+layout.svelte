<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<header>
	<a href="/" class="brand">borealis</a>
	<nav><a href="/docs">docs</a></nav>
</header>

<main>{@render children()}</main>

<style>
	:global(body) {
		margin: 0;
		font-family: system-ui, sans-serif;
		background: #2e3440;
		color: #eceff4;
		line-height: 1.6;
	}
	:global(a) { color: #88c0d0; }
	:global(table) { border-collapse: collapse; width: 100%; }
	:global(th), :global(td) { border: 1px solid #4c566a; padding: 0.3rem 0.6rem; text-align: left; }
	:global(code) { background: #3b4252; padding: 0 0.25rem; border-radius: 3px; }
	:global(pre) { background: #3b4252; padding: 1rem; border-radius: 6px; overflow-x: auto; }
	header {
		display: flex;
		justify-content: space-between;
		padding: 1rem 2rem;
		border-bottom: 1px solid #4c566a;
	}
	.brand { font-weight: bold; text-decoration: none; }
	main { max-width: 960px; margin: 0 auto; padding: 2rem; }
</style>
