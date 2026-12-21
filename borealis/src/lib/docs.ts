// The docs, rendered once at build time: markdown in content/<project>/ (README.md is the overview, docs/*.md and
// apps/*.md the pages) to HTML with highlighted code, inline icons, sized screenshots and checked links
import { readFileSync } from 'node:fs';
import { Marked, Renderer } from 'marked';
import { createHighlighterCoreSync, createCssVariablesTheme } from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';
import nix from 'shiki/langs/nix.mjs';
import fish from 'shiki/langs/fish.mjs';
import { arrows, glyph } from 'cabin/icons.ts';
import { href } from './href';

// code: the page shows code, so it preloads Iosevka
export type DocPage = { project: string; page: string; section: string; title: string; html: string; code: boolean };

const files = import.meta.glob(['/content/*/README.md', '/content/*/docs/*.md', '/content/*/apps/*.md'], {
	query: '?raw',
	import: 'default',
	eager: true
}) as Record<string, string>;

// Sidebar order: projects, sections, then pages within one; anything unlisted follows alphabetically
const projects = ['borealis', 'flurry'];
const sections: Record<string, string> = { '': 'Introduction', docs: 'Guide', apps: 'Apps' };
const order = ['profiles', 'options', 'apps', 'deploying', 'keybinds', 'shell', 'menus', 'sideview'];
const rank = (list: string[], item: string) => (list.indexOf(item) + 1 || list.length + 1);

// Code blocks: token colors are CSS variables (--shiki-*), mapped to the cabin palette by the docs page.
// Each token's inline style="color:var(--shiki-token-x)" becomes a one-letter class, a fraction of the bytes
const theme = createCssVariablesTheme({ name: 'cabin', variablePrefix: '--shiki-' });
const highlighter = createHighlighterCoreSync({ themes: [theme], langs: [nix, fish], engine: createJavaScriptRegexEngine() });
const tokens: Record<string, string> = { keyword: 'k', string: 's', 'string-expression': 's', constant: 'c', function: 'f', punctuation: 'u', comment: 'm', link: 'l' };
const highlight = (text: string, lang: string) => highlighter.getLoadedLanguages().includes(lang) &&
	highlighter.codeToHtml(text, { lang, theme: 'cabin' })
		.replace(/^<pre class="shiki cabin" style="[^"]*"/, '<pre class="shiki"')
		// one line per line already: drop the per-line wrappers (each line's last </span> closes its wrapper)
		.replace(/<span class="line">|<\/span>(?=\n|<\/code>)/g, '')
		.replace(/<span style="color:var\(--shiki-(?:foreground|token-parameter)\)">([^<]*)<\/span>/g, '$1')
		.replace(/<span style="color:var\(--shiki-token-([\w-]+)\)">/g, (span, t) => (tokens[t] ? `<span class="${tokens[t]}">` : span)) + '\n';

// Screenshots: imgs/<name>, written ![alt](<name>) or ![alt](<name> "wide"). Sized from the file (AVIF's ispe box),
// so the page never shifts as they load; the files are 2x the shown size
const images = import.meta.glob('/imgs/*.{avif,png,webp,jpg}', { query: '?url', import: 'default', eager: true }) as Record<string, string>;
function size(name: string) {
	const file = readFileSync(`imgs/${name}`);
	const at = file.indexOf('ispe');
	if (at < 0) throw new Error(`image: no size in imgs/${name} (AVIF only)`);
	return [file.readUInt32BE(at + 8), file.readUInt32BE(at + 12)].map((n) => Math.round(n / 2));
}

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const slug = (s: string) => s.toLowerCase().replace(/<[^>]+>|`/g, '').replace(/[^\w]+/g, '-').replace(/^-|-$/g, '');
const base = new Renderer();

// Links to other docs pages, checked once every page is rendered: [from, target]
const links: [string, string][] = [];

function render(src: string, from: string) {
	const ids: string[] = [];
	const md = new Marked({
		renderer: {
			image({ href, text, title }) {
				if (/^(https?:)?\//.test(href)) return false;
				const src = images[`/imgs/${href}`];
				if (!src) throw new Error(`${from}: no image imgs/${href}`);
				const [w, h] = size(href);
				// --w/--r let CSS size it within its max width and height before it loads (docs page img.shot)
				return `<img class="shot${title === 'wide' ? ' wide' : ''}" src="${src}" width="${w}" height="${h}" style="--w:${w}px;--r:${+(w / h).toFixed(4)}" alt="${escape(text)}" loading="lazy" decoding="async">`;
			},
			// Arrow keys in prose as flurry's arrow icons; code keeps the characters
			text(token) {
				return base.text.call(this, token).replace(/[←↑→↓]/g, (c) => glyph(...arrows[c]));
			},
			code({ text, lang }) {
				return highlight(text, lang ?? '');
			},
			link(token) {
				// The Borealis overview is /docs (href.ts); links written /docs/borealis mean it
				token.href = token.href.replace(/^\/docs\/borealis(?=$|#)/, '/docs');
				if (token.href.startsWith('/docs')) links.push([from, token.href]);
				return false;
			},
			heading({ tokens, depth }) {
				const text = this.parser.parseInline(tokens);
				const id = slug(text);
				ids.push(id);
				return `<h${depth} id="${id}"><a href="#${id}" class="ribbonAnchor">${text}</a></h${depth}>\n`;
			}
		}
	});
	const html = md.parse(src, { async: false });
	return { html, code: /<(code|pre|kbd)\b/.test(html), ids };
}

const rendered = Object.entries(files).map(([path, src]) => {
	const [, project, dir = '', file] = path.match(/^\/content\/([^/]+)\/(?:([^/]+)\/)?([^/]+)\.md$/)!;
	const page = file === 'README' ? '' : file;
	return {
		project,
		page,
		section: sections[dir] ?? dir,
		title: page ? (src.match(/^#\s+(.+)$/m)?.[1].replaceAll('`', '') ?? file).replace(/\s*\(.*\)$/, '') : 'Overview',
		...render(src, path)
	};
}).sort((a, b) =>
	rank(projects, a.project) - rank(projects, b.project) ||
	rank(Object.values(sections), a.section) - rank(Object.values(sections), b.section) ||
	rank(order, a.page) - rank(order, b.page) || a.page.localeCompare(b.page));

// Every docs link must land on a page, and on a heading when it names one
const anchors = new Map(rendered.map((p) => [href(p), p.ids]));
for (const [from, target] of links) {
	const [path, id] = target.split('#');
	const ids = anchors.get(path);
	if (!ids || (id && !ids.includes(id))) throw new Error(`${from}: broken link ${target}`);
}

export const pages: DocPage[] = rendered.map(({ ids, ...p }) => p);
