// Every modal ships in the main bundle, so opening or switching one never waits on the network
import type { Component } from 'svelte';
import type { ModalName } from '#lib/shell.svelte';
import { borealis } from '#lib/borealis';
import Launcher from './components/Launcher.svelte';
import Keybinds from './components/Keybinds.svelte';
import Contact from './components/Contact.svelte';
import TextConverter from './components/TextConverter.svelte';
import EmojiPicker from './components/EmojiPicker.svelte';
import Project from './components/Project.svelte';
import Snowboard from './components/Snowboard.svelte';

export const modalComponents: Record<Exclude<ModalName, null>, { component: Component<any>; props?: object }> = {
	launcher: { component: Launcher },
	keybinds: { component: Keybinds },
	contact: { component: Contact },
	textconverter: { component: TextConverter },
	emojipicker: { component: EmojiPicker },
	project: { component: Project },
	snowboard: { component: Snowboard },
	borealis: { component: Keybinds, props: { title: 'Borealis keybinds', groups: borealis } }
};
