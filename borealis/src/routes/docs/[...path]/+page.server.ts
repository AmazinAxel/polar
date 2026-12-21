import { redirect } from '@sveltejs/kit';
import { pages } from '#lib/docs.ts';
import { href } from '#lib/href.ts';
import type { EntryGenerator, PageServerLoad } from './$types';

// one docs tree for every project: /docs is the Borealis overview, /docs/<project>[/<page>] the rest
const path = (p: (typeof pages)[number]) => href(p).replace(/^\/docs\/?/, '');

// sidebar/pager entries only: the rendered html stays on the page that shows it
const nav = pages.map(({ project, page, section, title }) => ({ project, page, section, title }));

export const entries: EntryGenerator = () => pages.map((p) => ({ path: path(p) }));

export const load: PageServerLoad = ({ params }) => {
	const doc = pages.find((p) => path(p) === params.path.replace(/\/$/, ''));
	if (!doc) redirect(307, '/');
	return { doc, nav };
};
