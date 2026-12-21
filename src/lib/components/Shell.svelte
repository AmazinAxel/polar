<script lang="ts">
	import { page } from '$app/state';
	import Icon from 'cabin/Icon.svelte';
	import { replaceState } from '$app/navigation';
	import { shell, toggleModal, searchLauncher, clearOldest, invokeOldest, randomHero, notify, resetNotes, type ModalName } from '#lib/shell.svelte';
	import { fromPath, toPath, toQuery } from '#lib/routes';
	import Notifications from './Notifications.svelte';
	import { modalComponents } from '#lib/modals';

	let { hero }: { hero: number } = $props();

	// svelte-ignore state_referenced_locally
	shell.hero = hero;

	const initial = fromPath(page.url.pathname);
	Object.assign(shell, initial ?? { modal: null });

	resetNotes();
	if (!initial) {
		// read now: the URL becomes / right after
		const query = toQuery(page.url.pathname);
		notify("Error 404", "That resource isn't here!", [
			{ label: 'Search in Launcher', run: () => searchLauncher(query) }
		]);
	}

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

	// Inside a modal: its first scrollable part (e.g. the keybinds list), else the dialog itself
const modalScroller = (): Element | Window => {
const d = document.querySelector<HTMLElement>('dialog[open]');
return [...(d?.querySelectorAll<HTMLElement>('*') ?? [])].find((el) => el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY)) ?? d ?? window;
};
const scroll = (top: number) => (shell.modal ? modalScroller() : window).scrollBy(0, top);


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

	const alias: Record<string, string> = { ArrowDown: 'j', ArrowUp: 'k', PageDown: 'd', PageUp: 'u', Home: 'g', End: 'G' };
		function onkeydown(e: KeyboardEvent) {
			const key = alias[e.key] ?? e.key;
		if (e.ctrlKey || e.metaKey || e.altKey) return;
		if (typing(e.target)) {
			// leave a text field on the page; in a modal, Esc closes the modal instead
			if (e.key === 'Escape' && !shell.modal) (e.target as HTMLElement).blur();
			return;
		}
		if (shell.modal) {
			if (['j', 'k', 'd', 'u'].includes(key)) { e.preventDefault(); binds[key](); }
			else if (e.key === ' ') { e.preventDefault(); shell.modal = 'launcher'; }
			return;
		}
		const run = binds[key];
		if (!run) return;
		e.preventDefault();
		run();
	}

	// Touch: phones only bring the keyboard up for a focus inside the tap itself, and the launcher's
	// field only mounts after. So a throwaway field takes focus now; the launcher's autofocus moves it
	// on with the keyboard still up, and the stand-in leaves (focus can't come back to it on close).
	function openLauncher() {
		const proxy = document.createElement('input');
		proxy.setAttribute('aria-hidden', 'true');
		proxy.style.cssText = 'position:fixed;bottom:0;right:0;width:1px;height:1px;opacity:0;font-size:16px';
		proxy.addEventListener('blur', () => proxy.remove(), { once: true });
		document.body.append(proxy);
		proxy.focus({ preventScroll: true });
		toggleModal('launcher');
	}
</script>

<svelte:window {onkeydown} {onpopstate}/>

<Notifications/>
<button class="launch" onclick={openLauncher} aria-label="Search in Launcher"><Icon name="search"/></button>
{#if shell.modal}
	{@const { component: Active, props } = modalComponents[shell.modal]}
	<Active {...props}/>
{/if}

<style>
	/* Touch only: the launcher has no Space key there, so a thumb-reach button bottom right */
	.launch {
		display: none;
		position: fixed;
		right: calc(var(--l) + env(safe-area-inset-right));
		bottom: calc(var(--l) + env(safe-area-inset-bottom));
		z-index: 5;
		width: 56px;
		height: 56px;
		place-items: center;
		background: var(--dark1);
		border: var(--b) solid var(--blue3);
		color: var(--light3);
		font-size: 32px;
	}

	@media (hover: none) and (pointer: coarse) {
		.launch { display: grid; }
	}

	:global(.touch) .launch { display: grid; }
</style>
