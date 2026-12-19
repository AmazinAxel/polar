import { error } from '@sveltejs/kit';
import { pages } from '#lib/docs.ts';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () =>
	pages.map((p) => ({ project: p.project, page: p.page || undefined }));

export const load: PageLoad = ({ params }) => {
	const doc = pages.find((p) => p.project === params.project && p.page === (params.page ?? ''));
	if (!doc) error(404, 'Not found');
	return { doc, nav: pages.filter((p) => p.project === params.project) };
};
