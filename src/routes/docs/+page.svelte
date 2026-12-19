<script lang="ts">
	import { projects } from '#lib/docs.ts';
</script>

<svelte:head><title>Docs</title></svelte:head>

<h1>Docs</h1>
<div class="tiles">
	{#each projects as p (p)}
		<a class="tile" href="/docs/{p}"><h3>{p}</h3></a>
	{/each}
</div>
