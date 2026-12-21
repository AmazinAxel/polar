<script lang="ts">const images = import.meta.glob('/imgs/*.avif', { query: '?url', import: 'default', eager: true }) as Record<string, string>;</script>

<svelte:head><title>Borealis</title><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" /><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hammersmith+One&display=swap" /></svelte:head>

<section class="scene hero" style="--img: url({images['/imgs/hero.avif']})">
	<h1><span class="sr">Borealis</span><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="2.0 -134.6 565.6 140.4"><path fill="currentColor" d="M50.6-91.4L56.4-91.4L61.9-88.9L67.4-86.4L71.9-81.2L76.4-76L79.1-68L81.8-60L81.8-49L81.8-38.6L80.5-30.4L79.2-22.2L77-18L75.4-15.8L71.4-12.5L67.4-9.2L62.7-5.9L58-2.6L53.9-0.4L49.8 1.8L48 1.8L47 1.8L42.5 1.4L38 1L32.2 0.3L26.4-0.4L21.1-1.1L15.8-1.8L13-2.4L13-115.8L6-118.6L6-126L7.6-126.4L10.4-126.9L13.2-127.4L16.2-127.9L19.2-128.4L21.4-128.8L23.6-129.2L24.2-129.2L24.8-129.2L26.5-127.8L28.2-126.4L29.7-124.9L31.2-123.4L31.2-122.6L30.2-77.8L31.2-77.6L34.6-80.2L38.9-83.4L43.2-86.6L46.6-89L50-91.4L50.6-91.4M49.4-76.6L48.8-76.6L45.5-75.2L42.2-73.8L38.2-72L34.2-70.2L31.2-68.6L31.2-13.6L34.4-12.6L39.3-11.6L44.2-10.6L48.7-10.1L53.2-9.6L55-9.8L57.4-10.2L59.1-13.4L60.8-16.6L61.7-24.5L62.6-32.4L62.6-46.4L62.6-57.4L60.1-64L57.6-70.6L54.5-73.6L51.4-76.6L49.4-76.6M138.6 1.8L118 1.8L107.5-8.6L97-19L97-41.4L97-50.4L98.4-58.7L99.8-67L101.8-70.8L103.4-73.2L107.5-76.7L111.6-80.2L116.5-83.5L121.4-86.8L125.6-89.1L129.8-91.4L131.6-91.4L151.8-91.4L162.1-80.5L172.4-69.6L172.4-49.4L172.4-39.6L171-31.2L169.6-22.8L168-18L166.4-16L162.4-12.7L158.4-9.4L153.5-6L148.6-2.6L144.5-0.4L140.4 1.8L138.6 1.8M139.6-9.6L140.4-9.8L142.8-11L145.2-12.2L147.5-13.4L149.8-14.6L150.8-19.2L152-26.8L153.2-34.4L153.2-46.8L153.2-56.8L150.7-64.1L148.2-71.4L143.2-75.5L138.2-79.6L130.6-79.6L128.6-79.6L126.6-79.3L124.6-79L122.6-78L120-76.6L118.1-67.8L116.2-59L116.2-44.2L116.2-30L119.8-22.5L123.4-15L128.8-12.3L134.2-9.6L139.6-9.6M200.6 1.8L200 1.8L198.4 0.4L196.8-1L195.3-2.6L193.8-4.2L193.8-4.8L193.8-78.4L186.8-80.8L186.8-88.2L189.1-88.7L191.4-89.2L194.6-89.8L197.8-90.4L200.5-90.9L203.2-91.4L203.8-91.4L204.4-91.4L206.4-89.8L208.4-88.2L210.1-86.4L211.8-84.6L211.8-84L211.4-76.2L214.2-79L216.7-81.7L219.2-84.4L221.4-86.6L223.6-88.8L225.1-90.1L226.6-91.4L227-91.4L229.2-91.4L233.6-90.2L238-89L240.4-88.2L240.8-87L241.2-85L241.6-83L241.6-82L241.6-81.4L240.9-79.8L240.2-78.2L239.3-76.4L238.4-74.6L237.5-73.2L236.6-71.8L236.2-71.6L234.8-72.2L233-72.8L231.2-73.4L229.3-73.8L227.4-74.2L225.6-74.2L225-74.2L223.6-73.7L222.2-73.2L220.4-72.3L218.6-71.4L216.5-70.3L214.4-69.2L212-67.8L212-12.6L222.2-9.6L222.2-1.4L220.2-1.1L218.2-0.8L215.2-0.3L212.2 0.2L209 0.7L205.8 1.2L203.5 1.5L201.2 1.8L200.6 1.8M266.8-43.8L266.8-30.8L270.3-24L273.8-17.2L278.2-14.8L282.6-12.4L285.4-12.4L286.2-12.4L289.2-12.5L292.2-12.6L296.2-12.8L300.2-13L304.2-13.2L308.2-13.4L311.2-13.4L311.2-5.2L307.6-4L303-2.8L298.4-1.6L293.8-0.6L289.2 0.4L285.7 1.1L282.2 1.8L280.8 1.8L272.6 1.8L265-2.7L257.4-7.2L252.5-16.5L247.6-25.8L247.6-40.2L247.6-50.2L249-58.6L250.4-67L252.4-70.8L254-73.2L258.1-76.7L262.2-80.2L267.1-83.5L272-86.8L276.2-89.1L280.4-91.4L282.4-91.4L293.4-91.4L300.3-87.8L307.2-84.2L310.6-74.3L314-64.4L314-45.2L258-39.4L258-47L294.6-53L294.6-65.2L292-72.3L289.4-79.4L280.8-79.4L279.2-79.4L277.3-79.2L275.4-79L273.2-78L270.4-76.6L268.6-67.3L266.8-58L266.8-43.8M354.8 1.8L345.6 1.8L339.5-1.5L333.4-4.8L330.4-10.6L327.4-16.4L327.4-23.8L327.4-28.4L328.5-33.6L329.6-38.8L332.6-43.2L346.6-36L346-34L345.6-31.1L345.2-28.2L345.2-25.2L345.2-19.4L347.2-16.2L349.2-13L356-13L357-13L360.4-14.5L363.8-16L368.5-18.3L373.2-20.6L377.8-22.8L377.8-14.6L373-11L367.9-7.2L362.8-3.4L359.2-0.8L355.6 1.8L354.8 1.8M344.2-34.2L332.6-43.2L375.8-49.6L375.8-40.8L344.2-34.2M336.6-75.4L334-78.6L336.8-90.8L344-91.2L349.6-91.3L355.2-91.4L360.2-91.3L365.2-91.2L370.4-90.8L373.4-90.6L377.1-87.9L380.8-85.2L384.3-81.3L387.8-77.4L390.1-73.3L392.4-69.2L392.4-66.2L392.4-11.8L399.4-8.8L399.4-1.4L395.4-0.6L391.5 0.1L387.6 0.8L384.8 1.3L382 1.8L381.2 1.8L380.6 1.8L379 0.5L377.4-0.8L376.1-2.4L374.8-4L374.8-4.8L374.8-14.6L374.2-17L374.2-62.2L374.2-68.8L371.7-72L369.2-75.2L364-75.6L362-75.8L357.4-75.8L352.8-75.8L347.2-75.7L341.6-75.6L336.6-75.4M424.6 1.8L424 1.8L422.4 0.4L420.8-1L419.4-2.6L418-4.2L418-4.8L418-115.8L410.8-118.6L410.8-126L412.5-126.3L414.2-126.6L416.8-127.1L419.4-127.6L422.1-128.1L424.8-128.6L426.8-128.9L428.8-129.2L429.4-129.2L430-129.2L431.6-127.8L433.2-126.4L434.6-124.9L436-123.4L436-122.6L436-11.8L442.8-8.8L442.8-1.4L440.3-0.9L437.8-0.4L434.4 0.2L431 0.8L428.1 1.3L425.2 1.8L424.6 1.8M471.6 1.8L471 1.8L469 0.2L467-1.4L465.3-3.2L463.6-5L463.6-5.6L463.6-78.6L456.6-80.8L456.6-88.2L458.9-88.7L461.2-89.2L464.4-89.8L467.6-90.4L470.3-90.9L473-91.4L473.6-91.4L474.4-91.4L476.3-89.9L478.2-88.4L479.9-86.6L481.6-84.8L481.6-83.8L481.6-10.8L488.6-8.8L488.6-1.4L486.3-0.9L484-0.4L480.8 0.2L477.6 0.8L474.9 1.3L472.2 1.8L471.6 1.8M460.9-118.7L472.7-130.5L484.5-118.7L472.7-106.9ZM539.4 1.8L537.4 1.8L533 1.6L528.6 1.4L523 1L517.4 0.6L512.2 0.1L507-0.4L503.4-0.8L503.8-29.6L513.8-29.8L518-14.6L521.2-13.6L525.2-12.6L529.2-11.6L532.8-11L536.4-10.4L538.2-10.4L539.4-10.4L540.8-12.2L542.2-14L543.3-16.7L544.4-19.4L544.4-21.6L544.4-25.4L542.6-27.9L540.8-30.4L536.6-33L532.4-35.6L525.2-39.4L517.4-43.8L512.7-47.3L508-50.8L505.9-54.8L503.8-58.8L503.8-64L503.8-66.6L504-69.3L504.2-72L504.8-73.8L506.4-76.2L509.3-79.3L512.2-82.4L515.5-85.1L518.8-87.8L521.7-89.6L524.6-91.4L526.2-91.4L528.6-91.4L532.9-91.2L537.2-91L542.2-90.8L547.2-90.6L551.8-90.3L556.4-90L559.4-89.6L558.8-65.2L547.6-65.2L546.2-75.8L545.4-76.2L542.4-76.7L539.4-77.2L535.7-77.7L532-78.2L528.9-78.6L525.8-79L524.8-79L523.6-79L522.6-78.2L521.6-77.4L521-75.6L520.4-73.8L520.4-70.6L520.4-66.8L522.6-64.1L524.8-61.4L528.1-59.4L531.4-57.4L534.8-55.2L538.4-53L543.3-50.2L548.2-47.4L552.9-44.2L557.6-41L560.6-37.1L563.6-33.2L563.6-28.6L563.6-26.6L563.4-24L563.2-21.4L562.2-18.4L560.8-15.8L558-12.4L555.2-9L551.8-5.7L548.4-2.4L545.1-0.3L541.8 1.8"/></svg></h1>
	<p>Opinionated NixOS flake for power users!</p>
	<nav class="links" aria-label="Links">
		<a class="button" href="/docs">Docs</a>
		<a class="button" href="/docs/borealis/getting-started">Install</a>
	</nav>
</section>


{#snippet feature(title: string, items: [string, string?][], side: 'left' | 'right', more: string[] = [], image: string = '')}
	<section class="scene feature {side}" style="--img: url({image})">
				<div class="card-body">
			<h2>{title}</h2>
			<ul>
				{#each items as [main, aside]}
					<li>{#if side === 'left'}<span class="dot" aria-hidden="true" style="position:relative;top:-0.1em">◆</span>{/if}{#if aside}<span class="hint">{main}</span>{:else}{main}{/if}{#if side === 'right'}<span class="dot" aria-hidden="true" style="position:relative;top:-0.1em">◆</span>{/if}{#if aside}<span class="popover frost" role="tooltip">{aside}</span>{/if}</li>
				{/each}
			</ul>
			{#if more.length}
				<details>
					<summary>Advanced</summary>
					<ul>
						{#each more as item}<li>{#if side === 'left'}<span class="dot" aria-hidden="true" style="position:relative;top:-0.1em">◆</span>{/if}{item}{#if side === 'right'}<span class="dot" aria-hidden="true" style="position:relative;top:-0.1em">◆</span>{/if}</li>{/each}
					</ul>
				</details>
			{/if}
		</div>
	</section>
{/snippet}

{@render feature('Stay Focused', [
	['No distracting eye-candy'],
	['Instant widget loads!'],
	['Unique productivity features', 'Web sideview panels, task setting, integrated media compression tools & more!'],
	['Entirely keyboard-controlled'],
	['Thoughtful keybinds & defaults'],
	['Great support for compact keyboard layouts!'],
], 'left', [], images['/imgs/full-productivity.avif'])}

{@render feature('Secure Defaults', [
	['Encrypted mesh networking', 'Connect all your devices together w/ post quantum encryption!'],
	['Purely open source dependency chain'],
	['No reliance on other programs, APIs, or companies'],
	['No telemetry'],
	['Use it on your servers too!']
], 'right', [
	'Ephemeral root filesystem',
	'Secure boot support',
	'Out-of-the-box kernel & system hardening'
], images['/imgs/full-security.avif'])}

<!-- RAM: same config in a 4GB QEMU VM, free -m "used" 60s after autologin (sway, flurry, foot, pipewire): 683MB -->
{@render feature('Extremely Optimized', [
	['Base graphical closure of just 4.7GB'],
	['Low memory overhead of 0.7GB!']
], 'left', [
	'Ultra fast CachyOS kernel',
	'Power profiles maximizing speed and battery life',
	'Tuned networking and scheduler & boot configs'
], images['/imgs/full-m.avif'])}

<hr>

<nav class="links bottom" aria-label="Links">
	<div><a class="button" href="/docs">Docs</a><a class="button" href="/docs/borealis/getting-started">Install</a></div>
	<a class="button" href="https://github.com/AmazinAxel/borealis" target="_blank" rel="noopener noreferrer">Source <svg class="glyph" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path fill="currentColor" fill-rule="evenodd" d="M5 1H15V11H13V4.4142L2.4142 15L1 13.5858L11.5858 3H5Z"/></svg></a>
</nav>

<style>
	.scene.hero { display: grid; place-items: center; text-align: center; padding: 48px var(--l); max-width: 60rem; margin: 0 auto; }
	.hero h1 { margin: 0; width: min(100%, 40rem); line-height: 0; }
	.hero h1 svg { color: #d8dee9; width: 100%; height: auto; overflow: visible; filter: drop-shadow(0 0 8px color-mix(in srgb, currentColor 60%, transparent)); }
	.hero p { color: #d8dee9; margin: var(--m) 0 0; font-family: "Hammersmith One", sans-serif; font-size: 2rem; line-height: 1.2; }
	.links { margin-top: var(--l); display: flex; flex-wrap: wrap; justify-content: center; gap: var(--b); }
	.links.bottom { margin-top: 0; justify-content: space-between; }
	.links.bottom > div { display: flex; gap: var(--b); }

	.scene { --b: 3px; --edge: #ffffff1c; --tint: #2e344099; --light3: #d8dee9; }
	.feature { max-width: 60rem; margin: var(--l) auto 0; color: var(--light3); }
	.feature.right { text-align: right; }
	.feature.right .card-body { margin-left: auto; }
	.feature.left .card-body { margin-right: auto; }

	/* same as amazinaxel .scene: blurred wallpaper behind, faint inset outline */
	.scene { position: relative; isolation: isolate; padding: 48px var(--l); outline: var(--b) solid var(--edge); outline-offset: calc(-1 * var(--b)); }
	.scene::before, .scene::after { content: ''; position: absolute; inset: 0; z-index: -1; background: linear-gradient(var(--tint), var(--tint)), var(--img) center / cover; filter: blur(8px); }
	.scene::after { filter: blur(2px); }

	/* same as amazinaxel .frost: translucent panel, faint border */
	.frost { background: var(--frost); border: var(--b) solid var(--edge); background-clip: padding-box; max-width: 26rem; }
		.card-body { padding: var(--l); }
	.feature h2 { font-family: "Hammersmith One", sans-serif; font-size: 2.5rem; margin: 0 0 var(--m); }
	.feature ul { list-style: none; padding: 0; margin: 0; display: grid; gap: var(--m); }
	.feature li { font-size: 1.25rem; }
	.feature li .dot { display: inline-block; width: 0.9rem; text-align: center; margin-right: 0.75rem; }
	.feature.right li .dot { margin: 0 0 0 0.75rem; }
	.feature li { position: relative; }
	.feature li:has(.popover) { cursor: help; width: fit-content; }
	/* cabin.css link bar (--b thick, blue3, 0.15em up), dotted */
	.feature .hint { -webkit-box-decoration-break: clone; box-decoration-break: clone; background: repeating-linear-gradient(90deg, var(--blue3) 0 var(--b), transparent var(--b) calc(2 * var(--b))) no-repeat 0 calc(100% - 0.15em) / 100% var(--b); }
	.feature.right li:has(.popover) { margin-left: auto; }
	.feature .popover { position: absolute; z-index: 3; top: 100%; left: 0; width: max-content; max-width: 18rem; margin: 0; padding: var(--m, 8px); font-size: 1rem; text-align: left; --frost: #2e3440f2; backdrop-filter: blur(8px); display: none; }
	.feature.right .popover { left: auto; right: 0; }
	.feature li:hover .popover { display: block; }
	.feature details { margin-top: var(--m); }
	.feature summary { cursor: pointer; opacity: 0.7; font-size: 1rem; }
	.feature summary { list-style: none; display: flex; align-items: center; gap: 0.75rem; width: fit-content; }
	.feature summary::-webkit-details-marker { display: none; }
	.feature.right summary { margin-left: auto; flex-direction: row-reverse; }
	/* same 0.9rem column as .dot; literally half the ◆: flat cut on the column center, tip on the diamond edge (toward the text, or down when open) */
	.feature summary::before { content: ""; flex: none; width: 0.9rem; height: 0.9rem; background: currentColor; clip-path: polygon(50% calc(50% - 0.45rem), calc(50% + 0.45rem) 50%, 50% calc(50% + 0.45rem)); }
	.feature.right summary::before { clip-path: polygon(50% calc(50% - 0.45rem), calc(50% - 0.45rem) 50%, 50% calc(50% + 0.45rem)); }
	.feature details[open] > summary::before { clip-path: polygon(calc(50% - 0.45rem) 50%, calc(50% + 0.45rem) 50%, 50% calc(50% + 0.45rem)); }
	.feature summary:hover { opacity: 1; }
	/* divider from Advanced to the card edge, only while open */
	.feature summary::after { content: ""; flex: 1; height: var(--b); background: currentColor; opacity: 0.4; display: none; }
	.feature details[open] > summary { width: auto; }
	.feature details[open] > summary::after { display: block; }
	.feature details ul { margin-top: var(--m); }
	.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
</style>
