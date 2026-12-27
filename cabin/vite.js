// The Vite + SvelteKit config every site in this repo uses: vite.config.js is `export default site()`
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { checkMedia } from './media.js';

const dir = decodeURIComponent(new URL('.', import.meta.url).pathname);

// Build date as "MM/DD/YYYY HH:MM TZ" in Pacific time, e.g. "12/18/2026 12:15 PST"
function now() {
	const parts = new Intl.DateTimeFormat('en-US', {
		timeZone: 'US/Pacific', month: '2-digit', day: '2-digit', year: 'numeric',
		hour: 'numeric', minute: '2-digit', hourCycle: 'h23', timeZoneName: 'short'
	}).formatToParts(new Date());
	const get = (/** @type {string} */ type) => parts.find((p) => p.type === type)?.value ?? '';
	return `${get('month')}/${get('day')}/${get('year')} ${get('hour')}:${get('minute')} ${get('timeZoneName')}`;
}

/**
 * @param {import('@sveltejs/kit/vite').Config} [kit] options on top of these
 * @param {{ inlineFonts?: boolean }} [opts] inlineFonts: faces.css fonts go inside the page's inline CSS (data URIs)
 *   instead of preloaded files. For sites whose pages load JS: font preloads would queue behind its modulepreloads
 */
export const site = (kit = {}, { inlineFonts = false } = {}) => ({
	plugins: [
		{
			name: 'cabin-media',
			apply: 'build',
			buildStart() {
				const bad = checkMedia();
				if (bad.length) throw new Error(`Metadata in images or videos, run scripts/optimize-media.sh:\n${bad.join('\n')}`);
			}
		},
		// cabin.css's whole-font faces are for sites linking it from amazinaxel.com; bundled, faces.css replaces them
		{
			name: 'cabin-faces',
			enforce: 'pre',
			transform: (/** @type {string} */ code, /** @type {string} */ id) =>
				id === dir + 'css/cabin.css' ? code.replace(/@font-face\s*\{[^}]*\}/g, '') : undefined
		},
		sveltekit({
			adapter: adapter(),
			// Runes everywhere but in libraries
			compilerOptions: {
				runes: ({ filename }) => (filename.split(/[/\\]/).includes('node_modules') ? undefined : true)
			},
			files: { appTemplate: dir + 'app.html' },
			// Every page's CSS inline: first paint needs the HTML response only, no stylesheet round trip
			inlineStyleThreshold: Infinity,
			// 404.html is served at any unknown path, so /a/b must not resolve ./_app to /a/_app
			paths: { relative: false },
			// The build's date: the footer's "Generated" (import { version } from '$app/env')
			version: { name: now() },
			...kit
		})
	],
	build: { assetsInlineLimit: (/** @type {string} */ file) => (inlineFonts && file.endsWith('-sub.woff2')) || undefined },
	// SvelteKit only allows src/ and the like: add cabin/, outside each site's root, and borealis's imgs/
	server: { fs: { allow: [dir, 'imgs'] } }
});
