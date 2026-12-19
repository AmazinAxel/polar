<script lang="ts">
	import { onMount } from 'svelte';
	import Icon from '#lib/components/Icon.svelte';
	import Html from '#lib/components/Html.svelte';
	import emblaCarouselSvelte from 'embla-carousel-svelte';
	import type { EmblaCarouselType } from 'embla-carousel';
	import { otherShowcases, thumb } from '#lib/config';
	// width / height per showcase image, written by scripts/thumbs.sh
	import aspects from '#lib/aspects.json';
	const ar = (src: string) => (aspects as Record<string, number>)[src] ?? 4 / 3;

	// Slides take each image's own aspect (sized in CSS), so nothing is letterboxed or cropped.
	// Small copy on phones, full image on sharp screens
	const sizes = '(max-width: 48rem) 90vw, 720px';
	const srcset = (src: string) => `${thumb(`showcases/${src}`)} 720w, /media/showcases/${src} 2400w`;
	import { shell } from '#lib/shell.svelte';
	import Modal from './Modal.svelte';

	const p = $derived(otherShowcases[shell.project]);
	const images = $derived(p.images?.length ? p.images : [{ src: p.image, description: '' }]);

	let embla: EmblaCarouselType | undefined;

	// Any query string on the URL hides the source button. Read after mount: prerendered pages have no query
	let hasQuery = $state(false);
	onMount(() => (hasQuery = location.search !== ''));
	// h / l: previous / next image in the carousel (ignored while typing)
	const onkeydown = (e: KeyboardEvent) => {
		if (e.ctrlKey || e.metaKey || e.altKey || (e.target instanceof HTMLElement && e.target.matches('input, textarea, select, [contenteditable]'))) return;
		if (e.key === 'h' || e.key === 'ArrowLeft') embla?.scrollPrev();
		else if (e.key === 'l' || e.key === 'ArrowRight') embla?.scrollNext();
	};
	const source = $derived(hasQuery ? undefined : p.source);
	const links = $derived(p.links ?? []);
</script>

<!-- A shared project URL: fetch the first image with the HTML, not once the CSS and JS are in -->
<svelte:head><link rel="preload" as="image" imagesrcset={srcset(images[0].src)} imagesizes={sizes} fetchpriority="high"></svelte:head>

<svelte:window {onkeydown}/>
<Modal label={p.title}>
	{#snippet top()}
		<div class="gallery">
			<div class="viewport" use:emblaCarouselSvelte={{ options: { align: 'center', loop: images.length > 1, watchSlides: false }, plugins: [] }}
				onemblaInit={(e: CustomEvent) => (embla = e.detail)}>
				<div class="track" style="--maxar: {Math.max(...images.map((im) => ar(im.src)))}">
					{#each images as img, i}
						<!-- Same slide as the homepage carousel: blurred halo from --img, framed by .scene -->
						<div class="scene" style="--img: url({thumb(`showcases/${img.src}`)}); --ar: {ar(img.src)}">
							<img src="/media/showcases/{img.src}" srcset={srcset(img.src)} {sizes} alt={img.description || p.title} loading={i ? 'lazy' : 'eager'}>
							{#if img.description}
								<div class="caption frost"><p>{img.description}</p></div>
							{/if}
						</div>
					{/each}
				</div>
			</div>
			{#if images.length > 1}
				<button class="frost prev" onclick={() => embla?.scrollPrev()} aria-label="Previous image"><Icon name="left"/></button>
				<button class="frost next" onclick={() => embla?.scrollNext()} aria-label="Next image"><Icon name="right"/></button>
			{/if}
		</div>
	{/snippet}

	<h2>{p.title}</h2>
	{#if p.description}<p class="tagline">{p.description}</p>{/if}
	<div class="text">
		<Html text={p.body ?? ""}/>
	</div>
	{#if source || links.length}
		<hr>
		<nav>
			{#if source}
				<a class="button source" href={source} target="_blank" rel="noopener noreferrer"><Icon name="source"/> Source <Icon name="external"/></a>
			{/if}
			{#each links as { label, url, modal, icon }}
				{#if url}
					<a class="button" href={url} target="_blank" rel="noopener noreferrer">{#if icon}<Icon name={icon}/> {/if}{label} <Icon name="external"/></a>
				{:else if modal}
					<button data-modal={modal} onclick={() => (shell.modal = modal)}>{#if icon}<Icon name={icon}/> {/if}{label}</button>
				{/if}
			{/each}
		</nav>
	{/if}
</Modal>

<style>
	.gallery {
		position: relative;
	}

	/* Same as the homepage carousel: overflow clipped only sideways */
	.viewport {
		overflow-x: clip;
		cursor: grab;
	}

	/* Icon buttons: leading icon at 1.25em (its ink matches the cap height, like the Discord logo button), the
	   external arrow at 1em like every other text link, and one 0.5em gap on both sides of the label */
	nav a, nav button {
		display: inline-flex;
		align-items: center;
		gap: 0.5em;
	}
	nav :global(.glyph) { width: 1.25em; height: 1.25em; vertical-align: 0; }
	nav :global(a > .glyph:last-child) { width: 1em; height: 1em; }
	.track {
		display: flex;
		touch-action: pan-y pinch-zoom;
	}

	/* Slide: width follows the image's aspect ratio at a viewport-scaled height, so portrait shots
	   aren't cropped and neighbors peek in at the sides. Height also never exceeds what fits the
	   viewport's width at that ratio (100cqw / ar), so landscape shots on phones fill the width
	   uncropped. All slides share the height the widest one allows (--maxar), so a tall shot never
	   leaves empty space under a short one. Ratios are known up front: slides never resize while loading */
	.viewport { container-type: inline-size; }

	.scene {
		flex: 0 0 auto;
		/* Margin, not the track's gap: Embla counts the last slide's margin when it loops */
		margin-right: var(--l);
		height: min(clamp(14rem, 45vh, 24rem), 100cqw / var(--maxar));
		aspect-ratio: var(--ar);
		max-width: 100%;
		padding: 0;
	}

	.scene img {
		position: relative;
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		/* The image covers the scene's own outline, so draw the same border on it */
		outline: var(--b) solid var(--edge);
		outline-offset: calc(-1 * var(--b));
	}

	/* Caption panel along the image's bottom */
	.caption {
		position: absolute;
		left: var(--l);
		right: var(--l);
		bottom: var(--l);
		padding: var(--l);
	}

	.caption p { margin: 0; }

	/* Prev/next arrows, centered on the slides' sides */
	.gallery button {
		position: absolute;
		top: 50%;
		transform: translateY(-50%);
		z-index: 1;
	}

	.prev { left: var(--l); }
	.next { right: var(--l); }

	h2 { margin: 0; }
	.tagline { margin: -0.3em 0 var(--m); opacity: 0.75; line-height: 1.3; }
	hr { margin: var(--s) 0; }

	/* The whole dialog scrolls, gallery included, so the text needs no box of its own */
	/* Project dialogs: wider than the 500px default, so description lines run ~70 characters */
	:global(dialog:has(.gallery)) {
		overflow-y: auto;
		width: min(720px, calc(100vw - 2 * var(--l)));
	}


	.text :global(p) { margin: 0 0 var(--m); }
	.text :global(p:last-child) { margin: 0; }

	nav {
		display: flex;
		flex-wrap: wrap;
		gap: var(--b);
	}
</style>
