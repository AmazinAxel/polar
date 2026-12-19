import { marked } from 'marked';

// docs live in each project's repo (git submodules under content/): README.md is the index, docs/*.md and apps/*.md the pages
const files = import.meta.glob(['/content/*/README.md', '/content/*/docs/*.md', '/content/*/apps/*.md'], {
	query: '?raw',
	import: 'default',
	eager: true
}) as Record<string, string>;

export type DocPage = { project: string; page: string; title: string; html: string };

export const pages: DocPage[] = Object.entries(files)
	.map(([path, src]) => {
		const [, project, file] = path.match(/^\/content\/([^/]+)\/(?:.*\/)?([^/]+)\.md$/)!;
		return {
			project,
			page: file === 'README' ? '' : file,
			title: src.match(/^#\s+(.+)$/m)?.[1].replaceAll("`", "") ?? file,
			html: marked.parse(src, { async: false })
		};
	})
	.sort((a, b) => a.page.localeCompare(b.page));

export const projects = [...new Set(pages.map((p) => p.project))].sort();
