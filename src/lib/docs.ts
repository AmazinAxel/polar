import { marked } from 'marked';

const files = import.meta.glob('/src/docs/*/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

export type DocPage = { project: string; page: string; title: string; html: string };

export const pages: DocPage[] = Object.entries(files).map(([path, src]) => {
	const [, project, file] = path.match(/\/src\/docs\/([^/]+)\/([^/]+)\.md$/)!;
	return {
		project,
		page: file === 'index' ? '' : file,
		title: src.match(/^#\s+(.+)$/m)?.[1] ?? file,
		html: marked.parse(src, { async: false })
	};
});

export const projects = [...new Set(pages.map((p) => p.project))].sort();
