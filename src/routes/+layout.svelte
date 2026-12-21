<script lang="ts">
	import Icon from 'cabin/Icon.svelte';
	import Page from 'cabin/Page.svelte';
	import Shell from '#lib/components/Shell.svelte';
	let { data, children } = $props();
</script>

<svelte:head><link rel="icon" href="/favicon.ico" /></svelte:head>

<Page since={2016} mono>
	{#snippet before()}<Shell hero={data.hero}/>{/snippet}
	{@render children()}
	{#snippet links()}<a href="https://derpydoggo.is-a.dev" target="_blank" rel="noopener noreferrer">lil' bro's site <Icon name="external"/></a>{/snippet}
</Page>
