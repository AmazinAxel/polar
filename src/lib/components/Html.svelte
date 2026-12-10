<script lang="ts">
	// Renders trusted HTML from config.ts. Blank lines split paragraphs.
	// Links: href="/contact" or "/projects/slug" opens that modal, "#id" jumps, URLs open in a new tab with the external icon
	import { mount } from 'svelte';
	import Icon from '#lib/components/Icon.svelte';
	import { fromPath } from '#lib/routes';
	import { openProject, toggleModal } from '#lib/shell.svelte';

	let { text, class: cls }: { text: string; class?: string } = $props();
	const paragraphs = $derived(text.trim().split(/\n\s*\n/));

	function links(node: HTMLElement) {
		for (const a of node.querySelectorAll<HTMLAnchorElement>('a[href^="http"]')) {
			a.target = '_blank';
			a.rel = 'noopener noreferrer';
			a.append(' ');
			mount(Icon, { target: a, props: { name: 'external' } });
		}
	}

	function onclick(e: MouseEvent) {
		const href = (e.target as Element).closest('a')?.getAttribute('href');
		const t = href?.startsWith('/') && fromPath(href);
		if (!t || !t.modal) return;
		e.preventDefault();
		if (t.modal === 'project') openProject(t.project);
		else toggleModal(t.modal);
	}
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
{#each paragraphs as para}
	{#key para}<p class={cls} {onclick} {@attach links}>{@html para}</p>{/key}
{/each}
