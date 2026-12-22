<script lang="ts">
	// Hover text: the children are the visible text (dotted underline); hovering, focusing or tapping it shows the tip
	import type { Snippet } from 'svelte';
	let { children, tip }: { children: Snippet; tip: Snippet } = $props();
	let hovering = $state(false);
	let pinned = $state(false);
	const show = $derived(hovering || pinned);
	const id = $props.id();

	// Esc hides the tip first (WCAG 1.4.13), without also closing the modal around it
	function onkeydown(e: KeyboardEvent) {
		if (e.key !== 'Escape' || !show) return;
		e.preventDefault();
		e.stopPropagation();
		hovering = pinned = false;
	}
</script>
<style>
	.anchor { position: relative; display: inline-block; }
	.hint { cursor: help; }
	.hint:focus-visible { outline: var(--b) solid var(--blue2); }
	.popover { top: calc(100% + var(--s)); max-width: min(24rem, 80vw); }
	.popover :global(img) { display: block; max-width: 100%; }
</style>

<!-- svelte-ignore a11y_no_static_element_interactions (hover only; the focusable text is the keyboard path) -->
<span class="anchor" onmouseenter={() => (hovering = true)} onmouseleave={() => (hovering = false)}>
	<!-- svelte-ignore a11y_no_noninteractive_tabindex (focus shows the tip) -->
	<span class="hint" tabindex="0" aria-describedby={id} {onkeydown}
		onfocus={() => (pinned = true)} onblur={() => (pinned = false)}>{@render children()}</span>
	{#if show}<span class="card frost popover" {id} role="tooltip">{@render tip()}</span>{/if}
</span>
