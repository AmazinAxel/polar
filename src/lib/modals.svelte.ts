// Modals are code-split so the homepage ships without them (fuse.js, embla, the emoji list, ...).
// A prerendered modal URL loads its modal in +page.ts before hydration, so the open <dialog> in
// the HTML hydrates as-is; the others are fetched on intent (see Shell.svelte).
import type { Component } from 'svelte';
import type { ModalName } from '#lib/shell.svelte';

type Name = Exclude<ModalName, null>;
type Loaded = { component: Component<any>; props?: object };

const loaders: Record<Name, () => Promise<Loaded>> = {
	launcher: async () => ({ component: (await import('./components/Launcher.svelte')).default }),
	keybinds: async () => ({ component: (await import('./components/Keybinds.svelte')).default }),
	contact: async () => ({ component: (await import('./components/Contact.svelte')).default }),
	textconverter: async () => ({ component: (await import('./components/TextConverter.svelte')).default }),
	emojipicker: async () => ({ component: (await import('./components/EmojiPicker.svelte')).default }),
	project: async () => ({ component: (await import('./components/Project.svelte')).default }),
	snowboard: async () => ({ component: (await import('./components/Snowboard.svelte')).default }),
	borealis: async () => {
		const [{ default: component }, { borealis }] = await Promise.all([import('./components/Keybinds.svelte'), import('#lib/borealis')]);
		return { component, props: { title: 'Borealis keybinds', groups: borealis, width: '640px' } };
	}
};

export const loaded: Partial<Record<Name, Loaded>> = $state({});

export async function loadModal(name: Name) {
	loaded[name] ??= await loaders[name]();
}


