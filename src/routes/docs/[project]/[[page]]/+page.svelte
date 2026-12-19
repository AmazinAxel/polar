<script lang="ts">
	import { page } from '$app/state';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
	const href = (p: { project: string; page: string }) => `/docs/${p.project}${p.page ? `/${p.page}` : ''}`;
</script>

<svelte:head><title>{data.doc.title} · Docs</title></svelte:head>

<nav class="buttons">
	{#each data.nav as p (p.page)}
		<a class="button" href={href(p)} class:active={href(p) === page.url.pathname}>{p.title}</a>
	{/each}
</nav>

<article>{@html data.doc.html}</article>

<style>
	article :global(table) { border-collapse: collapse; width: 100%; }
	article :global(:is(th, td)) { border: var(--b) solid var(--dark4); padding: var(--s) var(--m); text-align: left; }
</style>
