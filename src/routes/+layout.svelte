<script lang="ts">
	import { page } from '$app/state';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();
	// docs pages: link the shown project's repo, top right like the journal's RSS link
	const project = $derived((page.data as { doc?: { project: string } }).doc?.project);
</script>

<a id="skipToContent" href="#content">Skip to content</a>

<main id="content">{@render children()}</main>

<footer>
	<div>
		<p>&copy;{new Date().getFullYear()} • AmazinAxel/Alec</p>
		<a href="https://github.com/AmazinAxel/borealis-site" target="_blank" rel="noopener noreferrer">Generated {data.date}</a>
	</div>
	{#if project}
		<div id="footerLinks">
			<a href="https://github.com/AmazinAxel/{project}" target="_blank" rel="noopener noreferrer">Source <svg class="glyph" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path fill="currentColor" d="M5 1H15V11H13V4.4142L2.4142 15L1 13.5858L11.5858 3H5Z"/></svg></a>
		</div>
	{/if}
</footer>

<style>
	/* docs: footer as wide as the docs page (its 82rem #content minus padding) */
	:global(body:has(.docs) footer) { max-width: calc(82rem - var(--l) * 2); }
	#footerLinks { display: flex; gap: var(--m); height: min-content; }
</style>
