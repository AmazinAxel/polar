<script lang="ts">
	let { children }: { children: () => any } = $props();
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
	span { position: relative; }
	button { padding: 0; border: 0; background: none; color: var(--blue2); cursor: help; }
</style>

<!-- Hover, focus or tap shows the tip; it stays while the pointer is over it -->
<!-- svelte-ignore a11y_no_static_element_interactions (hover only; the button is the keyboard path) -->
<span onmouseenter={() => (hovering = true)} onmouseleave={() => (hovering = false)}>
	<button type="button" aria-label="More info" aria-expanded={show} aria-controls={id} {onkeydown}
		onfocus={() => (pinned = true)} onblur={() => (pinned = false)}>ⓘ</button>
	{#if show}<span class="card frost popover" {id} role="tooltip">{@render children?.()}</span>{/if}
</span>
