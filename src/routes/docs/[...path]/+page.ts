import { error } from '@sveltejs/kit';
import { href, pages } from '#lib/docs.ts';
import type { EntryGenerator, PageLoad } from './$types';

// one docs tree for every project: /docs is the Borealis overview, /docs/<project>[/<page>] the rest
const path = (p: (typeof pages)[number]) => href(p).replace(/^\/docs\/?/, '');

export const entries: EntryGenerator = () => pages.map((p) => ({ path: path(p) }));

export const load: PageLoad = ({ params }) => {
	const doc = pages.find((p) => path(p) === params.path.replace(/\/$/, ''));
	if (!doc) error(404, 'Not found');
	return { doc, nav: pages };
};
