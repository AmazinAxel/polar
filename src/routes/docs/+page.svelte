<script lang="ts">
	import { projects } from '#lib/docs.ts';
</script>

<svelte:head><title>Docs</title></svelte:head>

<h1>Docs</h1>
<ul>
	{#each projects as p (p)}
		<li><a href="/docs/{p}">{p}</a></li>
	{/each}
</ul>
