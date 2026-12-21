<script lang="ts">
	import Icon from '#lib/components/Icon.svelte';
	import Hero from '#lib/components/hero.svelte';
	import Intro from '#lib/components/Intro.svelte';
	import { otherShowcases, minecraftServers, thumb } from '#lib/config';
	import { toggleModal, openProject, copyIp } from '#lib/shell.svelte';
	import { toPath } from '#lib/routes';
</script>

<style>
	/* Even rhythm: trim each line box to cap height / baseline so one --l gap measures ink to ink between title, tagline and buttons (line-height: 1 is the fallback where text-box is unsupported) */
	.scene { display: flex; flex-direction: column; align-items: flex-start; gap: var(--l); }
	.scene.right { align-items: flex-end; text-align: right; }
	.scene h3 { font-size: 3rem; line-height: 1; margin: 0; text-box: trim-both cap alphabetic; }
	.scene p { color: var(--light3); font-size: 1rem; font-weight: 400; line-height: 1.25; margin: 0; padding: 0; text-box: trim-both cap alphabetic; }
	.group { display: flex; flex-direction: column; gap: calc(var(--l) / 2); margin-top: calc(-1 * var(--b)); padding: var(--l); outline: var(--b) solid var(--edge); outline-offset: calc(-1 * var(--b)); }
	.group > .scene { align-self: stretch; }
	.actions { display: flex; flex-wrap: wrap; gap: var(--b); }
	.tiles { grid-template-columns: 1fr; } /* one column here; the journal uses the default grid */
	/* external tiles: arrow pinned to the card's right edge */
	.ext { display: flex; justify-content: space-between; align-items: center; gap: var(--m); }
	.footer { display: flex; justify-content: space-between; align-items: center; }
	h2 { margin: 0; padding: 2rem 0 1rem; }
	/* icon-only logo button: square, same height as text buttons (1lh + padding + border), glyph centered; glyph scaled so its ink matches the text cap height */
	.logo { display: inline-grid; place-items: center; padding: 0; box-sizing: border-box; block-size: calc(1lh + 2 * var(--m) + 2 * var(--b)); aspect-ratio: 1; }
	.logo > :global(.glyph) { width: 1.5em; height: 1.5em; vertical-align: 0; }
</style>

{#snippet showcase({ title, description, image, url }: { title: string; description: string; image: string; url?: string }, i: number)}
	{#if url}
	<a class="tile" href={url} target="_blank" rel="noopener noreferrer">
		<img class="bg" src={thumb(`showcases/${image}`)} alt="" loading="lazy" decoding="async">
		<div><h3 class="ext">{title} <Icon name="external"/></h3><p>{description}</p></div>
	</a>
	{:else}
	<a class="tile" href={toPath({ modal: "project", project: i })}
		onclick={(e) => { if (e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; e.preventDefault(); openProject(i); }}>
		<img class="bg" src={thumb(`showcases/${image}`)} alt="" loading="lazy" decoding="async">
		<div><h3>{title}</h3><p>{description}</p></div>
	</a>
	{/if}
{/snippet}

<svelte:head><title>Home</title></svelte:head>
<h1 class="sr-only">Alec (AmazinAxel)</h1>
<Hero>
	<Intro/>
</Hero>

<h2 id="mc">Minecraft server projects</h2>

<div class="scene head" style="--img: url({thumb('showcases/playboard.avif')})">
	<h3>Playboard</h3>
	<p>A platform & community for creators</p>
	<a class="button frost logo" href="https://discord.playboardmc.com" target="_blank" rel="noopener noreferrer"><Icon name="discord" label="Playboard Discord server"/></a>
</div>
<div class="group">
	{#each minecraftServers as { title, image, description, align, ips, links }}
		<div class="scene" class:right={align == 'right'} style="--img: url({thumb(`showcases/${image}`)})">
			<h3>{title}</h3>
			<p>{description}</p>
			<div class="actions">
				{#each ips as ip}
					<button class="frost" onclick={() => copyIp(ip)}>{ip}</button>
				{/each}
				{#each links as { href, label, icon }}
					<a class="button frost" class:logo={icon} {href} target="_blank" rel="noopener noreferrer">{#if icon}<Icon name={icon} {label}/>{:else}{label} <Icon name="external"/>{/if}</a>
				{/each}
			</div>
		</div>
	{/each}
</div>

<h2 id="projects">My other projects</h2>
<div class="tiles">
	{#each otherShowcases as p, i}
		{@render showcase(p, i)}
	{/each}
</div>

<hr>
<div class="footer"><a class="button" href="https://journal.amazinaxel.com" target="_blank" rel="noopener noreferrer">My Journal <Icon name="external"/></a><button class="contact" data-modal="contact" onclick={() => toggleModal('contact')}>Contact me!</button></div>
