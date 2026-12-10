import type { ModalName } from '#lib/shell.svelte';
export type Link = { label: string; url?: string; modal?: Exclude<ModalName, null>; icon?: 'keyboard' | 'source' };
export type ShowcaseImage = { src: string; description: string };
export const thumb = (path: string) => `/media/sm/${path.replace(/\.\w+$/, ".avif")}`;

export type Showcase = {
	title: string;
	slug: string;
	image: string;
	description: string;
	body?: string;
	images?: ShowcaseImage[];
	source?: string;
	links?: Link[];
};

export const launcherDefaults: string[] = [
	'Site keybinds',
	'Borealis keybinds',
	'My journal',
	'MC small text converter',
	'MC emoji picker'
];

export const intro = {
	image: 'me.avif',
	text: `<strong>Hi! I'm Alec!</strong> You may know me from some <a href="#mc">MC projects</a> or from one of my <a href="#projects">other projects</a>. You can find me <a href="https://journal.amazinaxel.com">journaling</a> and I'm always <a href="/contact">happy to talk</a>!!`,
	desktop: `Also: this site is modal & keyboard-navigable - you can press <kbd>space</kbd> to open a launcher inspired by my <a href="/borealis">Flurry</a> design language!`
};

export const otherShowcases: Showcase[] = [
	{
		title: 'Wintergreen',
		slug: 'wintergreen',
		image: 'wintergreen/wintergreen.avif',
		description: 'Precached, hyperfocused reading firmware for Xteink X4',
		body: `
		<strong>Why?</strong>

		Firmwares like Crosspoint and Crossink are architectured around the Xteink's MCU computing and compiling things for itself.

		Wintergreen is very intelligently designed to offload ALL rendering and computing to a more capable device, such as your own computer.

		This streamlines the entire library and workflow. Instead of slow, unreliable epub rendering & compilation on-device, we can prune, stylize and format books in parallel locally. This eliminates the need for a 3rd party app like Calibre and keeps your books clean. Plus, it saves you a <em>LOT</em> of time.

		<strong>Other notable things</strong>

		Maybe a way to describe Wintergreen is what it DOESN'T have - we have no Settings menu, stat tracking, or bookmarks. There's nothing to distract you from your page.

		Given our tuned hyperefficent memory management, Bluetooth page turner support is native and highly stable, even when using Wifi sync. It supports back/select actions on 2-key page turners too!

		Page turns are at the absolute fastest of what this Eink panel can push, since pages and menus are pre-rendered and loaded in memory.

		Because there is minimal CPU usage, we can achieve the best possible battery life on this device.

		You can pass the generated book files directly to the device over USB-C (which is very convenient on-the-go!) or upload them right to the SD card.

		Or, if you have a storage provider or a Homelab, you can also push the books and pull them over the Internet. Setting up a sync server also allows you to sync/auto-manage read books and store your raw epub library.

		As with all of my projects, the UX is very thoughtfully designed to maximize your own reading efficiency. From button placement in the quickmenu to the organized library menu, Wintergreen is meant for power users and people who care about every second of their time.
		`,
		images: [
			{ src: 'wintergreen/wintergreen.avif', description: '' },
			{ src: 'wintergreen/wintergreen-art.avif', description: 'Art drawn by hand!' },
			{ src: 'wintergreen/wintergreen-homelab.jpeg', description: 'Integrates with any homelab' },
			{ src: 'wintergreen/wintergreen-pageturner.avif', description: `Pairs nicely with a Bluetooth page turner!` }
		],
		source: 'https://github.com/AmazinAxel/wintergreen'
	}, {
		title: 'Snowboard + Conifer',
		slug: 'snowboard',
		image: 'snowboard/snowboard.avif',
		description: `Ortholinear, columnarstaggered Corne-like low-profile CH32X035 wired split keeb with a custom firmware!`,
		body: `
			<b>CH32X035</b>

			Rather than using a module, I used a new, ultra low power single MCU. I created my own firmware for it. This means that the latency and the power usage on this keyboard is at the bare minimum and draws very little from a laptop battery, for example.

			As far as I can tell, I'm the first one to use this chip for a split keeb?

			<b>A USB-C interconnect?</b>

			Quite an interesting decision, I know. Looking back this was a terrible idea. But it's fun nonetheless having an interconnect doubling as a high speed USB-C cable in my bag when I need it!

			There is only one MCU so the right half communicates directly with the MCU on the left half. No IO expander!

			<b>A minimalist's dream!</b>

			No LEDs and its wired only, reversible PCB and it was cost optimized to be under $100 before tax & shipping!
			Not to mention, it's extremely small, lightweight and is ultra low-profile. I used linear Choc switches so the keyboard stays quiet.
			However, it lacks features such as hotswaps and a plate.

			I'm working on a v2 to improve my design!
		`,
		images: [
			{ src: 'snowboard/snowboard.avif', description: '' },
			{ src: 'snowboard/schematic.avif', description: 'PCB schematic' },
			{ src: 'snowboard/full-pcb.png', description: 'PCB tracing' },
			{ src: 'snowboard/MCU.avif', description: 'MCU tracing' },
			{ src: 'snowboard/snowboard-pcb.avif', description: 'PCB' },
			{ src: 'snowboard/snowboard-5.webp', description: 'Top-down CAD view' },
			{ src: 'snowboard/snowboard-6.avif', description: 'Side CAD view' },
			{ src: 'snowboard/pcb-assemble.avif', description: 'All the parts' },
			{ src: 'snowboard/snowboard-dev.jpg', description: 'Wiring and debugging the MCU' },
			{ src: 'snowboard/building.avif', description: 'Connecting it together' },
			{ src: 'snowboard/snowboard-top.avif', description: 'Top-down' },
			{ src: 'snowboard/snowboard-layered.avif', description: 'Both halfs stacked!' }
		],
		source: 'https://github.com/amazinaxel/snowboard',
		links: [
			{ label: 'Layout', modal: 'snowboard', icon: 'keyboard' }
		]
	}, {
		title: 'Flurry + Borealis',
		slug: 'borealis',
		image: 'flake.avif',
		description: `A highly keyboard-optimized, opinionated NixOS desktop configuration for productive daily use`,
		images: [
			{ src: 'flurry/flake.avif', description: '' },
			{ src: 'flurry/my-devices.avif', description: 'All my devices run Borealis!' },
			{ src: 'flurry/chat.avif', description: 'An actually productive assistant' },
		],
		links: [
			{ label: 'Borealis source', url: 'https://github.com/AmazinAxel/borealis', icon: 'source' },
			{ label: 'Flurry source', url: 'https://github.com/AmazinAxel/flurry', icon: 'source' },
			{ label: 'Keybinds', modal: 'borealis', icon: 'keyboard' }
		]
	// }, {
		// title: 'Firewatch',
		// image: 'firewatch.avif',
		// slug: 'firewatch',
		// source: 'https://github.com/AmazinAxel/firewatch',
		// description: `Custom ESP32-powered SDS011 wildfire smoke sensor hooked up to a solar cell battery pack that displays its AQI health readings on a TRMNL display`
	}, {
		title: 'Snowpane',
		image: 'snowpane/homelab.avif',
		slug: 'snowpane',
		source: 'https://github.com/AmazinAxel/snowpane',
		description: `Ultra low power home server controller orchestrating my programs, backups, services and automations`,
		images: [
			{ src: 'snowpane/homelab.avif', description: 'My homelab!' },
			{ src: 'snowpane/homelab-front.avif', description: 'Only what I need to see' },
			{ src: 'snowpane/homelab-logs.avif', description: '...including task logs!' },
			{ src: 'snowpane/homelab-shutdown.avif', description: `It's more useful than you'd think!` },
			{ src: 'snowpane/sds.avif', description: 'The hub for my ESP32 IoT devices' }
		]
	// }, {
	// 	title: 'Bark',
	// 	image: 'bark.avif',
	// 	slug: 'bark',
	// 	source: 'https://github.com/AmazinAxel/bark',
	// 	description: `Modified Blot firmware + hardware intended for automated precise, high speed poster & stickersheet handwriting/printing`
	// }, {
	// 	title: 'Aurora',
	// 	image: 'aurora.avif',
	// 	slug: 'aurora',
	// 	source: 'https://github.com/AmazinAxel/aurora',
	// 	description: `Lightweight, highly legible Watchy firmware integrating a Pomodoro focus timer`
	// }, {
	// 	title: 'Anbernix',
	// 	image: 'anbernix.avif',
	// 	slug: 'anbernix',
	// 	source: 'https://github.com/AmazinAxel/anbernix',
		// description: `NixOS hardware support flake for Anbernic handhelds`
	}
];

export const minecraftServers = [
	{
		title: 'Nocturn',
		image: 'nocturn.avif',
		description: 'Murder mystery with a ton of roles',
		align: 'left',
		ips: ['nocturn.minekeep.gg'],
		// launcher: the link's name in the launcher, where the server title isn't next to it
		links: [{ href: 'https://discord.nocturnmc.net', label: 'Discord', icon: 'discord' as const, launcher: 'Nocturn Discord server' }]
	}, {
		title: 'Permafrost',
		image: 'permafrost.avif',
		description: 'Hardcore survival in a snowy tundra',
		align: 'right',
		ips: [],
		links: [{ href: 'https://permafrostmc.com', label: 'In closed alpha', icon: undefined, launcher: 'Permafrost website' }]
	}
];

export const heroItems = [
	{
		location: 'Mt. Baker • Washington State',
		image: 'baker.avif'
	}, {
		location: 'San Juan Islands • Washington State',
		image: 'san-juan-islands.avif'
	}, {
		location: 'North Cascades National Park • Washington State',
		image: 'north-cascades.avif'
	}, {
		location: 'First Hill • Seattle, WA',
		image: 'seattle-first-hill.avif'
	}, {
		location: 'Concrete • Washington State',
		image: 'concrete.avif'
	}, {
		location: 'La Jolla • California',
		image: 'la-jolla.avif'
	}, {
		location: 'Ross Lake • North Cascades National Park',
		image: 'ross-lake.avif'
	}, {
		location: 'San Diego I-8 (south) • California',
		image: 'san-diego-i8-south.avif'
	}, {
		location: 'Wenatchee River • Washington State',
		image: 'wenatchee-river.avif'
	}, {
		location: 'Shaw Island • Washington State',
		image: 'shaw-island-trees.avif'
	}
];
