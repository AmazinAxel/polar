<script lang="ts">
	import Html from '#lib/components/Html.svelte';
	import { intro } from '#lib/config';
</script>

<div class="intro">
	<div class="text frost">
		<Html text={intro.text}/>
		{#if intro.desktop}<Html text={intro.desktop} class="desktop"/>{/if}
	</div>
	{#if intro.image}<img src="/media/{intro.image}" alt="Alec">{/if}
</div>


<style>
	.intro {
		display: flex;
		gap: var(--l);
		max-width: 60rem;
		text-align: left;
	}

	.text { flex: 1; padding: var(--l); }

	.text :global(p) { margin: 0; }
	.text :global(p + p) { margin-top: var(--m); }

	/* Stretches to the text box's height (at least square), cropped to fill */
	img {
		width: 12rem;
		min-height: 0;
		contain: size; /* ignore the photo's own ratio: height comes only from the row, no layout shift */
		object-fit: cover;
		object-position: 60% 25%; /* keep head in frame when cropped wide or tall */
		outline: var(--b) solid #ffffff4f;
		outline-offset: calc(-1 * var(--b));
	}

	.text :global(kbd) { padding: 0 var(--s); }

	/* The keyboard note only makes sense with a keyboard and mouse */
	@media not (pointer: fine) {
		.text :global(.desktop) { display: none; }
	}

	/* Phones: photo above the text */
	@media (max-width: 40rem) {
		.intro { flex-direction: column-reverse; align-items: center; }
		img { width: 10rem; aspect-ratio: 1; }
	}
</style>
