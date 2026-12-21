import { Marked, Renderer } from 'marked';
import { createHighlighterCoreSync, createCssVariablesTheme } from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';
import nix from 'shiki/langs/nix.mjs';
import fish from 'shiki/langs/fish.mjs';

// code blocks: highlighted at build time; token colors are CSS vars (--shiki-*) mapped to the cabin palette in the docs page
const theme = createCssVariablesTheme({ name: 'cabin', variablePrefix: '--shiki-' });
const highlighter = createHighlighterCoreSync({ themes: [theme], langs: [nix, fish], engine: createJavaScriptRegexEngine() });
const highlight = (text: string, lang: string) =>
	highlighter.getLoadedLanguages().includes(lang) ? highlighter.codeToHtml(text, { lang, theme: 'cabin' }) + '\n' : false;

// docs live in content/<project>/: README.md is the index, docs/*.md and apps/*.md the pages
const files = import.meta.glob(['/content/*/README.md', '/content/*/docs/*.md', '/content/*/apps/*.md'], {
	query: '?raw',
	import: 'default',
	eager: true
}) as Record<string, string>;

export type Heading = { id: string; text: string };
export type DocPage = { project: string; page: string; section: string; title: string; html: string; headings: Heading[] };

// sidebar order: sections, then pages within one; unlisted pages follow alphabetically
const sections: Record<string, string> = { '': 'Introduction', docs: 'Guide', apps: 'Apps' };
const order = ['profiles', 'options', 'apps', 'deploying', 'keybinds', 'shell', 'menus', 'sideview'];
const rank = (page: string) => (order.indexOf(page) + 1 || order.length + 1);
// Borealis first, then Flurry, then anything else
const projectOrder = (p: string) => (['borealis', 'flurry'].indexOf(p) + 1 || 3);

const slug = (s: string) => s.toLowerCase().replace(/<[^>]+>|`/g, '').replace(/[^\w]+/g, '-').replace(/^-|-$/g, '');

// screenshots: imgs/<name>, referenced from markdown as ![alt](<name>) or ![alt](<name> "wide")
const images = import.meta.glob('/imgs/*.{avif,png,webp,jpg}', { query: '?url', import: 'default', eager: true }) as Record<string, string>;
const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

// arrow keys (←↑→↓) in prose become flurry-style arrow icons, served by amazinaxel.com (source: polar/static/media/icons);
// code spans/blocks keep the characters
const arrowIcons: Record<string, [string, string]> = { '←': ['left', 'Left'], '↑': ['up', 'Up'], '→': ['right', 'Right'], '↓': ['down', 'Down'] };
const arrows = (html: string) => html.replace(/[←↑→↓]/g, (c) => {
	const [name, label] = arrowIcons[c];
	return `<span class="glyph" style="--icon: url(https://amazinaxel.com/media/icons/${name}.svg)" role="img" aria-label="${label}"></span>`;
});
const baseRenderer = new Renderer();

function render(src: string) {
	const headings: Heading[] = [];
	const md = new Marked({
		renderer: {
			// ![alt](name.avif) or ![alt](name.avif "wide") resolves name against imgs/; full URLs pass through
			image({ href, text, title }) {
				if (/^(https?:)?\//.test(href)) return false;
				const src = images[`/imgs/${href}`];
				if (!src) throw new Error(`image: no /imgs/${href}`);
				return `<img class="shot${title === "wide" ? " wide" : ""}" src="${src}" srcset="${src} 2x" alt="${escape(text)}" loading="lazy" />`;
			},
			text(token) {
				return arrows(baseRenderer.text.call(this, token));
			},
			code({ text, lang }): string | false {
				return highlight(text, lang ?? '');
			},
			heading({ tokens, depth }) {
				const text = this.parser.parseInline(tokens);
				const id = slug(text);
				if (depth === 2) headings.push({ id, text });
				return `<h${depth} id="${id}"><a href="#${id}" class="ribbonAnchor">${text}</a></h${depth}>\n`;
			}
		}
	});
	return { html: md.parse(src, { async: false }), headings };
}

export const pages: DocPage[] = Object.entries(files)
	.map(([path, src]) => {
		const [, project, dir = '', file] = path.match(/^\/content\/([^/]+)\/(?:([^/]+)\/)?([^/]+)\.md$/)!;
		return {
			project,
			page: file === 'README' ? '' : file,
			section: sections[dir] ?? dir,
			title: file === 'README' ? 'Overview' : (src.match(/^#\s+(.+)$/m)?.[1].replaceAll('`', '') ?? file).replace(/\s*\(.*\)$/, ''),
			...render(src)
		};
	})
	.sort((a, b) =>
		projectOrder(a.project) - projectOrder(b.project) ||
		Object.values(sections).indexOf(a.section) - Object.values(sections).indexOf(b.section) ||
		rank(a.page) - rank(b.page) || a.page.localeCompare(b.page));
