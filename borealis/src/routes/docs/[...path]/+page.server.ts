import { error } from '@sveltejs/kit';
import { pages } from '#lib/docs';
import { href } from '#lib/href';
import type { EntryGenerator, PageServerLoad } from './$types';

// One docs tree for every project: /docs is the Borealis overview, /docs/<project>[/<page>] the rest
const path = (p: { project: string; page: string }) => href(p).replace(/^\/docs\/?/, '');

// Sidebar/pager entries only: the rendered html stays on the page that shows it
const nav = pages.map(({ project, page, section, title }) => ({ project, page, section, title }));

export const entries: EntryGenerator = () => pages.map((p) => ({ path: path(p) }));

export const load: PageServerLoad = ({ params }) => {
	const doc = pages.find((p) => path(p) === params.path.replace(/\/$/, ''));
	if (!doc) error(404);
	return { doc, nav };
};
