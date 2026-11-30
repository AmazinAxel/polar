<script lang="ts">
	import Icon from './Icon.svelte';

	let { text }: { text: string } = $props();
	const arrows = { '←': ['left', 'Left'], '↑': ['up', 'Up'], '→': ['right', 'Right'], '↓': ['down', 'Down'] } as const;
</script>

{#each text.split(/([←↑→↓])/) as part}{#if part in arrows}{@const [name, label] = arrows[part as keyof typeof arrows]}<Icon {name} {label}/>{:else}{part}{/if}{/each}
