<script lang="ts">
	import { page } from '$app/state';
	import { replaceState } from '$app/navigation';
	import { shell, toggleModal, closeModal, clearOldest, invokeOldest, randomHero, notify, resetNotes, type ModalName } from '#lib/shell.svelte';
	import { fromPath, toPath } from '#lib/routes';
	import Notifications from './Notifications.svelte';
	import { loaded, loadModal } from '#lib/modals.svelte';

	let { hero }: { hero: number } = $props();

	// svelte-ignore state_referenced_locally
	shell.hero = hero;

	const initial = fromPath(page.url.pathname);
	Object.assign(shell, initial ?? { modal: null });

	resetNotes();
	if (!initial)
		notify("Error 404", "That resource isn't here!", [
			{ label: 'Search in Launcher', run: () => toggleModal('launcher'), mobileOnly: true }
		]);

	$effect(() => {
		const path = toPath(shell);
		// keep the query string (it hides the project source button)
		if (path !== location.pathname) replaceState(path + location.search, {});
	});

	// Opened from the page: fetch the modal's code (already there for a prerendered modal URL)
	$effect(() => { if (shell.modal) loadModal(shell.modal); });

	// Fetch a modal's code on intent (hover, focus, touch) on whatever opens it: a link to its URL or a
	// [data-modal] button. Modals never opened are never downloaded
	function intent(e: Event) {
		const el = (e.target as Element).closest?.('a[href], [data-modal]');
		if (!el) return;
		const modal = el instanceof HTMLAnchorElement
			? el.origin === location.origin && fromPath(el.pathname)?.modal
			: ((el as HTMLElement).dataset.modal as ModalName);
		if (modal) loadModal(modal);
	}

	// Back/Forward after a modal was opened: follow the URL (the effect above then finds nothing to do)
	const onpopstate = () => Object.assign(shell, fromPath(location.pathname) ?? { modal: null });

	const typing = (el: EventTarget | null) =>
		el instanceof HTMLElement && (el.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName));

	const scroll = (top: number) => window.scrollBy(0, top);

	// Space activates a focused control instead of opening the launcher
	const activatable = (el: EventTarget | null) => el instanceof Element && !!el.closest("button, a[href], summary, [role=button]");

	const binds: Record<string, () => void> = {
		' ': () => toggleModal('launcher'),
		'?': () => toggleModal('keybinds'),
		j: () => scroll(100),
		k: () => scroll(-100),
		d: () => scroll(innerHeight / 2),
		u: () => scroll(-innerHeight / 2),
		g: () => window.scrollTo(0, 0),
		G: () => window.scrollTo(0, document.body.scrollHeight),
		i: randomHero,
		c: clearOldest,
		m: invokeOldest
	};

	function onkeydown(e: KeyboardEvent) {
		if (e.ctrlKey || e.metaKey || e.altKey) return;
		if (typing(e.target)) {
			// leave a text field on the page; in a modal, Esc closes the modal instead
			if (e.key === 'Escape' && !shell.modal) (e.target as HTMLElement).blur();
			return;
		}
		if (shell.modal) {
			if (e.key === 'x') closeModal();
			return;
		}
		if (e.key === ' ' && activatable(e.target)) return;
		const run = binds[e.key];
		if (!run) return;
		e.preventDefault();
		run();
	}
</script>

<svelte:window {onkeydown} {onpopstate}/>
<svelte:document onpointerover={intent} onfocusin={intent} ontouchstart={intent}/>

<Notifications/>
{#if shell.modal && loaded[shell.modal]}
	{@const { component: Active, props } = loaded[shell.modal]!}
	<Active {...props}/>
{/if}
