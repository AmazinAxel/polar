<script lang="ts">
	// Key names as text, the arrow characters as arrow icons
	import Icon from 'cabin/Icon.svelte';
	import { arrows } from 'cabin/icons.ts';

	let { text }: { text: string } = $props();
</script>

{#each text.split(/([←↑→↓])/) as part}{#if arrows[part]}{@const [name, label] = arrows[part]}<Icon {name} {label}/>{:else}{part}{/if}{/each}
