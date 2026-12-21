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
const order = [
	'getting-started', 'installation', 'system-setup', 'profiles', 'options', 'settings',
	'apps', 'deploying', 'menus', 'keybinds', 'shell', 'sideview', 'development'
];
const rank = (page: string) => (order.indexOf(page) + 1 || order.length + 1);
// Borealis first, then Flurry, then anything else
const projectOrder = (p: string) => (['borealis', 'flurry'].indexOf(p) + 1 || 3);

const slug = (s: string) => s.toLowerCase().replace(/<[^>]+>|`/g, '').replace(/[^\w]+/g, '-').replace(/^-|-$/g, '');

// screenshots: imgs/<name>, referenced by name from ```figure <name> blocks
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

// ```figure name.png [wide]
// Caption (optional, inline markdown)
// ---
// x,y[>labelY][,l|r] Label text (inline markdown)
// ```
// x/y are % of the image; the label sits beside the image on the nearer side, at labelY (default y)
function figure(md: Marked, name: string, body: string, wide = false) {
	const src = images[`/imgs/${name}`];
	if (!src) throw new Error(`figure: no /imgs/${name}`);
	const [head, rest] = /^---$/m.test(body) ? body.split(/^---$\n?/m, 2) : ['', body];
	const notes = rest.split('\n').filter((l) => l.trim()).map((l, i) => {
		const m = l.match(/^\s*([\d.]+),([\d.]+)(?:>([\d.]+))?(?:,([lr]))?\s+(.+)$/);
		if (!m) throw new Error(`figure ${name}: bad line "${l}"`);
		const [, x, y, ly, side, text] = m;
		return { n: i + 1, x: +x, y: +y, ly: +(ly ?? y), side: side ?? (+x < 50 ? 'l' : 'r'), html: md.parseInline(text, { async: false }) };
	});
	// the image spans IMG_L..IMG_R % of the figure; labels fill the gutters
	const IMG_L = 28, IMG_R = 72, W = IMG_R - IMG_L;
	const lines = notes.map((a) => {
		const tx = IMG_L + (a.x * W) / 100;
		const gx = a.side === 'l' ? IMG_L - 1 : IMG_R + 1;
		const kx = a.side === 'l' ? Math.min(IMG_L + 3, tx) : Math.max(IMG_R - 3, tx);
		return `<polyline points="${gx},${a.ly} ${kx},${a.ly} ${tx},${a.y}" />`;
	}).join('');
	const dots = notes.map((a) => `<span class="figDot" style="left:${a.x}%;top:${a.y}%">${a.n}</span>`).join('');
	const labels = notes.map((a) => `<li class="figNote ${a.side}" style="top:${a.ly}%"><b>${a.n}</b><span>${a.html}</span></li>`).join('');
	const caption = head.trim() ? `<figcaption>${md.parseInline(head.trim(), { async: false })}</figcaption>` : '';
	return `<figure class="fig${wide ? " figWide" : ""}"><div class="figStage">` +
		`<svg class="figLines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${lines}</svg>` +
		`<div class="figImg"><img src="${src}" alt="${escape(head.trim() || name)}" loading="lazy" />${dots}</div>` +
		`<ol class="figNotes">${labels}</ol></div>${caption}</figure>\n`;
}

function render(src: string) {
	const headings: Heading[] = [];
	const md = new Marked({
		renderer: {
			text(token) {
				return arrows(baseRenderer.text.call(this, token));
			},
			code({ text, lang }): string | false {
				const m = lang?.match(/^figure\s+(\S+)(\s+wide)?$/);
				return m ? figure(md, m[1], text, !!m[2]) : highlight(text, lang ?? '');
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

export const projects = [...new Set(pages.map((p) => p.project))];

// one docs tree: Borealis overview is /docs, everything else /docs/<project>[/<page>]
export const href = (p: { project: string; page: string }) =>
	p.project === 'borealis' && !p.page ? '/docs' : `/docs/${p.project}${p.page ? `/${p.page}` : ''}`;
