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
		description: 'Focused reading firmware for micro e-readers',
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

		Or, if you have a storage provider or a homelab <a href="/projects/snowpane">(like mine!)</a>, you can also push the books and pull them over the Internet. Setting up a sync server also allows you to sync/auto-manage read books and store your raw epub library.

		As always, the UX is very thoughtfully designed to maximize your own reading efficiency. From button placement in the quickmenu to the organized library menu, Wintergreen is meant for power users and people who care about every second of their time.
		`,
		images: [
			{ src: 'wintergreen/wintergreen.avif', description: '' },
			// { src: 'wintergreen/wintergreen-art.avif', description: 'Art drawn by hand!' },
			{ src: 'wintergreen/wintergreen-homelab.avif', description: 'Integrates with your devices' },
			{ src: 'wintergreen/wintergreen-pageturner.avif', description: `Pairs nicely with a Bluetooth clicker!` },
			{ src: 'wintergreen/wintergreen-cover.avif', description: '' },
			// { src: 'wintergreen/wintergreen-sleep.avif', description: '' },
			{ src: 'wintergreen/wintergreen-book.avif', description: '' },
			{ src: 'wintergreen/wintergreen-library.avif', description: 'Library view' },
			{ src: 'wintergreen/wintergreen-chapters.avif', description: 'Quickmenu' },
			{ src: 'wintergreen/wintergreen-case.avif', description: '' }
		],
		source: 'https://github.com/AmazinAxel/wintergreen'
	}, {
		title: 'Snowboard + Conifer',
		slug: 'snowboard',
		image: 'snowboard/snowboard.avif',
		description: `Wired split keyboard with a custom firmware!`,
		body: `
			<b>CH32X035</b>

			Rather than using a module, I used a new, ultra low power single MCU. I created my own firmware for it. This means that the latency and the power usage on this keyboard is at the bare minimum and draws very little from a laptop battery, for example.

			As far as I can tell, I'm the first one to use this chip for a split keeb?

			<b>A USB-C interconnect?</b>

			Quite an interesting decision, I know. Looking back this was a terrible idea. But it's fun having an interconnect doubling as a high speed USB-C cable in my bag when I need it!

			There is only one MCU so the right half communicates directly with the MCU on the left half. No IO expander!

			<b>Super cheap!!</b>

			Snowboard has no LEDs and its wired-only PCB was cost optimized to be under $25 with tax & shipping!

			It's extremely small, lightweight and ultra low-profile. I used linear Choc switches so the keyboard stays quiet.
			Its design is based on a ortholinear, columnarstaggered Corne layout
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
			{ src: 'snowboard/building.avif', description: 'Connecting them together' },
			{ src: 'snowboard/snowboard-top.avif', description: '' },
			{ src: 'snowboard/snowboard-layered.avif', description: '' },
			{ src: 'snowboard/snowboard-desk.avif', description: 'At my desk!' },
			{ src: 'snowboard/snowboard-split.avif', description: '' },
			{ src: 'snowboard/snowboard-hand.avif', description: '' }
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
		body: `I'm making a dedicated website for this project! More info on Flurry, Borealis, Snowflake and related projects soon!!`,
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
	}, {
		title: 'Firewatch',
		image: 'firewatch/firewatch.avif',
		images: [
			{ src: 'firewatch/firewatch.avif', description: '' },
			{ src: 'firewatch/firewatch-solar.avif', description: 'Solar powered' },
			{ src: 'firewatch/firewatch-display.avif', description: 'Fire weather readings & predictions at a glance' },
			{ src: 'firewatch/firewatch-sensor.avif', description: 'Sensor & battery pack' },
			{ src: 'firewatch/firewatch-back.avif', description: `Lil' brother made the TRMNL's case ;)` }
		],
		slug: 'firewatch',
		source: 'https://github.com/AmazinAxel/firewatch',
		description: `Solar wildfire smoke sensor displaying its AQI health readings on an e-ink display`,
		body: `
			<strong>Firetracker</strong> is the ESP32-powered SDS011 particulate sensor. I hooked it up to a solar cell pack so it may be left outside or taken on the go.

			My family has several high risk, smoke-sensitive individuals. Unfortunately, Washington State commonly experiences a wildfire season every fall. <strong>Firescreen</strong> helps us be informed about the smoke we're breathing in. It utilizes a TRMNL e-ink dashboard to show the raw PM2.5 and PM10 values organized into a simple AQI reading, with a 24hr or 7d graph, and smoke weather predictions and government readings for accuracy.
		`
	}, {
		title: 'Snowpane',
		image: 'snowpane/homelab.avif',
		slug: 'snowpane',
		source: 'https://github.com/AmazinAxel/snowpane',
		description: `Display controller for an ultra low power home server orchestrating backups, services and automations`,
		body: `
			My always on Pi Zero 2W which:

			<span style="position:relative;top:-0.1em">◆</span> Makes automatic local and offsite backups of my projects & media

			<span style="position:relative;top:-0.1em">◆</span> Uses an encrypted pass store to keep my devices secure and synced

			<span style="position:relative;top:-0.1em">◆</span> Hosts my local music that is shared between all my devices and can rsync images or other media

			<span style="position:relative;top:-0.1em">◆</span> Keeps my <a href="/projects/wintergreen">Wintergreen</a> books up to date and stores my reading state and my book library

			<span style="position:relative;top:-0.1em">◆</span> Hosts <a href="/projects/avalanche">Avalanche</a> which I can access thru my mesh and also orchestrates its daily thermal prints

			<span style="position:relative;top:-0.1em">◆</span> Stores Firetracker readings for <a href="/projects/firewatch">Firewatch</a>

			<span style="position:relative;top:-0.1em">◆</span> Manages push notifications and my automations

			<span style="position:relative;top:-0.1em">◆</span> Proxies LAN IoT devices to my mesh network so I can access devices like <a href="/projects/bark">Permablot</a> more securely, also handles Wake-on-LAN for waking my build server outside the LAN for energy efficiency

			<span style="position:relative;top:-0.1em">◆</span> My Wireguard mesh coordination server that also acts as an exit node (VPN) and as a relay when I need it

			Everything is stored on a USB drive which ensures data redundancy and longer SD card lifespan.

			The display panel (snowpane!) is used for displaying the status of these services, for viewing logs and for on-premise control of the device.

			For my own security and privacy, the source of my homelab's configuration flake is private. It's based on <a href="/projects/borealis">Borealis</a>, so you can make your own!
		`,
		images: [
			{ src: 'snowpane/homelab.avif', description: 'My homelab!' },
			{ src: 'snowpane/homelab-front.avif', description: 'Only what I need to see' },
			{ src: 'snowpane/homelab-logs.avif', description: '...including task logs!' },
			{ src: 'snowpane/homelab-shutdown.avif', description: 'On-premise device control if the mesh acts up' },
			{ src: 'snowpane/sds.avif', description: 'The hub for my ESP32 IoT devices' },
			{ src: 'snowpane/iot-devices.avif', description: 'Some of the devices it manages' }
		]
	}, {
		title: 'Bark',
		image: 'bark/bark.avif',
		images: [
			{ src: 'bark/bark.avif', description: '' },
			{ src: 'bark/bark-gantry.avif', description: '' },
			{ src: 'bark/bark-carriage.avif', description: '' },
			{ src: 'bark/bark-underside.avif', description: '' }
		],
		slug: 'bark',
		source: 'https://github.com/AmazinAxel/bark',
		description: `Pen plotter firmware + hardware intended for automated precise, high speed poster & stickersheet handwriting`,
		body: `
			Hack Club's Blot is a pen plotter. Originally made for programmable art, I joined the Stardance Ambassador program and wanted to use it for printing posters with a unique hand-drawn look.

			Originally, I used a Pi Zero 2W in place of a connected computer for printing but found the overhead of managing it in a workflow where it constantly required power cycling slow & tedious.
			Bark replaces the original Xiao ESP32-C3 with an upgraded Xiao ESP32-S3, giving it Wi-Fi printing capabilities and dual core processing speed. It boots instantly and can be proxied into a mesh so you can turn it on, align it, and start printing instantly.

			Sam Liu's <a href="https://github.com/samdev-7/upgraded-blot">upgraded Blot firmware</a> introduced GRBL support so I could translate PDFs into something readable by the firmware. I forked it and integrated web compilation for stickersheets too. I also improved it to make it more reliable + faster for drafting and polished & tuned poster-quality final prints.

			Because prints don't require a connected PC, there's less points of failure. Gcode is saved in the device's flash so it's very reliable, even if there's a power failure mid-print. It can be paused and cancelled at any time easily.

			Permablot is my own customized Blot hardware using the Bark firmware. It features magnetic paper, siderail support attachments and better stability for faster prints and less wobble! Today, you might find me using this for printing labels and small notes.
		`
	}, {
		title: 'Aurora',
		image: 'aurora/aurora.avif',
		images: [
			{ src: 'aurora/aurora.avif', description: '' },
			{ src: 'aurora/aurora-time.avif', description: 'Legible watchface!' },
			{ src: 'aurora/aurora-pomodoro.avif', description: 'Choose a Pomodoro preset!' },
			{ src: 'aurora/aurora-logo.avif', description: 'Sleep/charging art' },
			{ src: 'aurora/aurora-charge-cradle.avif', description: 'Charging station' },
			// { src: 'aurora/aurora-logo-angle.avif', description: '' }
		],
		slug: 'aurora',
		source: 'https://github.com/AmazinAxel/aurora',
		description: `Lightweight, highly legible e-ink watch firmware integrating a Pomodoro focus timer`,
		body: `
			Being able to focus on a single task is one of my greatest shortcomings. I found a Pomodoro timer to help with focus, but I realized that a phone app is distracting and embedding it into <a href="/projects/borealis">Flurry</a> wouldn't help me for hardware tasks away from my computer.

			I made Aurora so I could stay efficient no matter what I'm doing. It utilizes the Watchy's built in vibration motor and sticks with its original philosophy of being minimal and lightweight. My Watchy uses a custom, low profile case which blends well with the minimalism of Aurora.

			The firmware is hyperoptimized and easily lasts weeks (months?) on a single charge. Its UI is designed to be readable at a glance instantly.
		`
	}, {
		title: 'Anbernix',
		image: 'anbernix/anbernic-case-front.avif',
		images: [
			{ src: 'anbernix/anbernix-keyboard.avif', description: 'Full Linux terminal in a tiny package!' },
			{ src: 'anbernix/anbernic-case-front.avif', description: 'My custom case' },
			{ src: 'anbernix/anbernic-case-side.avif', description: '' },
			{ src: 'anbernix/anbernic-case-top.avif', description: 'Easy to store!' },
			// { src: 'anbernix/anbernic-case-back.avif', description: '' }
		],
		slug: 'anbernix',
		source: 'https://github.com/AmazinAxel/anbernix',
		description: `NixOS hardware support flake for Anbernic handhelds`,
		body: `
			Having spent months bringing up support for the device, a generous contributor helped me make RG35XX-H support more reusable as its own flake.

			Anbernix brings up compatibility for this device by reusing ROCKNIX patches, so all the hardware works great. It can be used to port NixOS to other H700-based devices and their quirks.

			This project expands the hacking capability of these cost-effective gaming devices and turns them into full-fledged pocket desktops!

			For the RG35XX-H specifically, these computers are very capable for light browsing and multimedia viewing. Featuring two USB-C ports, you can use both for data transfer or USB devices with Anbernix. The mini HDMI & audio jack works great on a large display and both SD card slots are fully functional. While GPU support is ongoing, I run my device with Retroarch and can play Portmaster games like Stardew Valley exceptionally well.

			Anbernix enables you to have the flexibility and freedom of true optimized Linux with the excellent software support of NixOS!
		`
	}, {
		title: 'Avalanche',
		image: 'avalanche/avalanche.avif',
		images: [
			{ src: 'avalanche/avalanche.avif', description: '' },
			{ src: 'avalanche/avalanche-sideview.avif', description: 'In a Flurry sideview!' },
			{ src: 'avalanche/avalanche-mobile.avif', description: '' },
			{ src: 'avalanche/avalanche-calendar.avif', description: '' },
			{ src: 'avalanche/avalanche-thermal-printer.avif', description: 'Thermal printer support!' }
		],
		slug: 'avalanche',
		'source': 'https://github.com/AmazinAxel/avalanche',
		description: 'Ultraefficient planner and goal tracker with thermal printing support',
		body: `
			I've bounced around several different 'productivity' apps, each fundamentally incompatible with my keyboard oriented workflow. I was encumbered by extremely slow & mobile-unfriendly apps.

			Avalanche is a fast planning board with no overhead. It can load almost instantly and supports setting goals, multimedia boards and several plans & lists at once. It's optimized for both desktop and mobile usage.

			I bought a cat thermal printer and hooked it up to my <a href="/projects/snowpane">homelab</a> so that my tasks are printed each morning at my desk. Each print is neatly organized and helps to keep me on track for the day!
		`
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
