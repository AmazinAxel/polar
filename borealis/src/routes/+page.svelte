<script lang="ts">
	import Icon from 'cabin/Icon.svelte';
	import Logo from '#lib/Logo.svelte';
	import hammersmith from '#lib/fonts/hammersmith-one.woff2?url';

	// Scene backgrounds are only ever shown blurred: small copies (scripts/thumbs.sh)
	const scenes = import.meta.glob('/imgs/sm/*.avif', { query: '?url', import: 'default', eager: true }) as Record<string, string>;
	const scene = (name: string) => scenes[`/imgs/sm/${name}.avif`];

	// [text, hover note]
	type Feature = { title: string; side: 'left' | 'right'; image: string; items: [string, string?][]; more?: string[] };
	const features: Feature[] = [
		{
			title: 'Stay Focused', side: 'left', image: 'full-productivity',
			items: [
				['No distracting eye-candy'],
				['Instant widget loads!'],
				['Unique productivity features', 'Web sideview panels, task setting, integrated media compression tools & more!'],
				['Entirely keyboard-controlled'],
				['Thoughtful keybinds & defaults'],
				['Great support for compact keyboard layouts!']
			]
		}, {
			title: 'Secure Defaults', side: 'right', image: 'full-security',
			items: [
				['Encrypted mesh networking', 'Connect all your devices together w/ post quantum encryption!'],
				['Purely open source dependency chain'],
				['No reliance on other programs, APIs, or companies'],
				['No telemetry'],
				['Apps are contained', 'Discord, Minecraft mods, KiCad and more can only see their own folders, never your keys or projects!'],
				['Hides your private info when you share your screen!', 'Clipboard, Wi-Fi networks & notifications hide themselves, and an indicator shows when something is recording you'],
				['Use it on your servers too!']
			],
			more: ['Ephemeral root filesystem', 'Secure boot support', 'Out-of-the-box kernel & system hardening', 'New USB devices can wait until you unlock']
		}, {
			// RAM: same config in a 4GB QEMU VM, free -m "used" 60s after autologin (sway, flurry, foot, pipewire): 683MB
			title: 'Extremely Optimized', side: 'left', image: 'full-m',
			items: [
				['Base graphical closure of just 4.7GB'],
				['Low memory overhead of 0.7GB!']
			],
			more: ['Ultra fast CachyOS kernel', 'Power profiles maximizing speed and battery life', 'Tuned networking and scheduler & boot configs']
		}
	];
</script>

<svelte:head>
	<link rel="preload" as="font" type="font/woff2" href={hammersmith} crossorigin="anonymous" />
	<link rel="preload" as="image" href={scene('hero')} fetchpriority="high" />
</svelte:head>

<section class="scene hero" style="--img: url({scene('hero')})">
	<h1><span class="sr-only">Borealis</span><Logo /></h1>
	<p>Opinionated NixOS flake for power users!</p>
	<a class="button" href="/docs">Install it!</a>
</section>

{#each features as { title, side, image, items, more }}
	<section class="scene feature {side}" style="--img: url({scene(image)})">
		<h2>{title}</h2>
		<ul>
			{#each items as [text, note]}
				{#if note}<li class="tip"><span><span class="hint">{text}</span></span><span class="popover frost" role="tooltip">{note}</span></li>{:else}<li>{text}</li>{/if}
			{/each}
		</ul>
		{#if more}
			<details>
				<summary>Advanced</summary>
				<ul>{#each more as text}<li>{text}</li>{/each}</ul>
			</details>
		{/if}
	</section>
{/each}

<hr>

<nav class="buttons" aria-label="Links">
	<a class="button" href="/docs">Documentation</a>
	<a class="button" href="https://github.com/AmazinAxel/borealis" target="_blank" rel="noopener noreferrer">Source <Icon name="external"/></a>
</nav>

<style>
	@font-face {
		font-family: 'Hammersmith One';
		font-display: block;
		src: url(../lib/fonts/hammersmith-one.woff2) format('woff2'); /* cut to ASCII (Google Fonts' latin, OFL) */
	}

	/* Every scene alike: cabin's 48px rhythm, text kept --l * 2 off the outline, --l between scenes */
	.scene { padding: 48px calc(2 * var(--l)); color: var(--light3); }
	.feature { margin-top: var(--l); }
	h2, .hero p { font-family: 'Hammersmith One', sans-serif; }

	.hero { display: flex; flex-direction: column; align-items: center; gap: var(--l); text-align: center; }
	h1 { margin: 0; width: min(100%, 40rem); line-height: 0; }
	h1 :global(svg) { width: 100%; height: auto; overflow: visible; filter: drop-shadow(0 0 8px color-mix(in srgb, currentColor 60%, transparent)); }
	.hero p { margin: 0; font-size: 2rem; line-height: 1.2; }

	.right { text-align: right; }
	h2 { margin: 0 0 var(--l); font-size: 2.5rem; }
	ul { display: grid; gap: var(--m); margin: 0; padding: 0; list-style: none; font-size: 1.25rem; }
	/* ◆ bullet on the outer side, in its own column: wrapped lines hang beside it, never under it */
	li { display: flex; gap: 0.75rem; align-items: baseline; }
	li::before, .right li::after { content: '◆' / ''; flex: none; width: 0.9rem; position: relative; top: -0.1em; text-align: center; }
	.right li { justify-content: flex-end; }
	.right li::before { content: none; }

	/* An item with a note: cabin's .hint bar under each line (inline: in a span, not the flex item itself); the note hangs below while hovered */
	.tip { position: relative; width: fit-content; cursor: help; }
	.right .tip { margin-left: auto; }
	.popover { display: none; top: 100%; font-size: 1rem; text-align: left; --frost: #2e3440f2; }
	.right .popover { left: auto; right: 0; }
	.tip:hover .popover { display: block; }

	details, details ul { margin-top: var(--m); }
	/* A disclosure row: the ◆ cut in half, centered in the bullet column (tip toward the text, down when
	   open), then a rule out to the scene's edge while open */
	summary { display: flex; align-items: center; gap: 0.75rem; width: fit-content; list-style: none; cursor: pointer; opacity: 0.7; }
	summary::-webkit-details-marker { display: none; }
	summary:hover { opacity: 1; }
	.right summary { margin-left: auto; flex-direction: row-reverse; }
	summary::before { content: ''; flex: none; width: 0.9rem; height: 0.9rem; background: currentColor; clip-path: polygon(calc(50% - 0.225rem) calc(50% - 0.45rem), calc(50% + 0.225rem) 50%, calc(50% - 0.225rem) calc(50% + 0.45rem)); }
	.right summary::before { clip-path: polygon(calc(50% + 0.225rem) calc(50% - 0.45rem), calc(50% - 0.225rem) 50%, calc(50% + 0.225rem) calc(50% + 0.45rem)); }
	[open] > summary { width: auto; }
	[open] > summary::before { clip-path: polygon(calc(50% - 0.45rem) calc(50% - 0.225rem), calc(50% + 0.45rem) calc(50% - 0.225rem), 50% calc(50% + 0.225rem)); }
	[open] > summary::after { content: ''; flex: 1; height: var(--b); background: currentColor; opacity: 0.4; }

	nav { justify-content: space-between; }
</style>
