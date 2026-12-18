<script lang="ts">
	import { page } from '$app/state';
	import { replaceState } from '$app/navigation';
	import { shell, toggleModal, closeModal, clearOldest, invokeOldest, randomHero, notify, resetNotes, type ModalName } from '#lib/shell.svelte';
	import { fromPath, toPath } from '#lib/routes';
	import Notifications from './Notifications.svelte';
	import { modalComponents } from '#lib/modals';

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


	// Remember focus (and a text field's caret) when the first modal opens, before the dialog steals it;
	// switching modals keeps the original. Once all are closed, hand it back where it was.
	let opener: { el: HTMLElement; start: number | null; end: number | null } | null = null;
	let wasOpen = false;
	$effect.pre(() => {
		const open = !!shell.modal;
		if (open && !wasOpen) {
			const el = document.activeElement;
			const field = el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement ? el : null;
			let start = null, end = null;
			try { start = field?.selectionStart ?? null; end = field?.selectionEnd ?? null; } catch {}
			opener = el instanceof HTMLElement && el !== document.body ? { el, start, end } : null;
		}
		wasOpen = open;
	});
	$effect(() => {
		if (shell.modal || !opener) return;
		const { el, start, end } = opener;
		opener = null;
		if (!el.isConnected) return;
		el.focus({ preventScroll: true });
		if (start !== null && (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement))
			try { el.setSelectionRange(start, end ?? start); } catch {}
	});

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

<Notifications/>
{#if shell.modal}
	{@const { component: Active, props } = modalComponents[shell.modal]}
	<Active {...props}/>
{/if}
