<script lang="ts">
	import Icon from "#lib/components/Icon.svelte";
	import Shell from '#lib/components/Shell.svelte';
	let { data, children } = $props();
</script>
<svelte:head>
	<link rel="stylesheet" href="/css/cabin.css"/>
</svelte:head>

<a id="skipToContent" href="#content">Skip to content</a>
<Shell hero={data.hero}/>

	<main id="content">
		{@render children?.()}
	</main>

	<footer>
		<div>
			<p>&copy;2016-{new Date().getFullYear()} • AmazinAxel/Alec</p>
			<a href="https://github.com/AmazinAxel/site" target="_blank" rel="noopener noreferrer">Site last generated on {data.date} <Icon name="external"/></a>
		</div>
		<a href="https://derpydoggo.is-a.dev" target="_blank" rel="noopener noreferrer">lil' bro's site <Icon name="external"/></a>
	</footer>
