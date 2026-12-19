<script lang="ts">
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
</script>

<svelte:head><title>{data.doc.title} · Docs</title></svelte:head>

<div class="docs">
	<aside>
		{#each data.nav as p (p.page)}
			<a href="/docs/{p.project}{p.page ? `/${p.page}` : ''}">{p.title}</a>
		{/each}
	</aside>
	<article>{@html data.doc.html}</article>
</div>

<style>
	.docs { display: grid; grid-template-columns: 180px 1fr; gap: 2rem; }
	aside { display: flex; flex-direction: column; gap: 0.5rem; }
</style>
