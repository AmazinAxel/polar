// Every modal has a URL, so it can be shared: /contact, /projects/snowboard, ...
// Each one is prerendered with its modal already open (see [...path]/+page.ts).
import { otherShowcases } from '#lib/config';
import { modals, type ModalName } from '#lib/shell.svelte';

type Open = { modal: ModalName; project: number };

export const toPath = ({ modal, project }: Open) =>
	modal === 'project' ? `/projects/${otherShowcases[project].slug}`
	: modal ? `/${modal}` : '/';

/** The modal a path opens, or undefined when nothing lives there. */
export function fromPath(path: string): Open | undefined {
	const [first, second, ...rest] = path.split('/').filter(Boolean);
	if (rest.length) return;
	if (!first) return { modal: null, project: 0 };
	if (first === 'projects') {
		const project = otherShowcases.findIndex((p) => p.slug === second && !p.url);
		return project < 0 ? undefined : { modal: 'project', project };
	}
	if (second || !(modals as readonly string[]).includes(first)) return;
	return { modal: first as ModalName, project: 0 };
}

/** A missing path as a launcher search: its last part, as words (/a/my-page.html: "my page"). */
export function toQuery(path: string) {
	let last = path.split('/').filter(Boolean).at(-1) ?? '';
	try { last = decodeURIComponent(last); } catch {}
	return last.replace(/\.\w+$/, '').replace(/[-_+\s]+/g, ' ').trim();
}

export const modalPaths = [
	...modals.map((m) => `/${m}`),
	...otherShowcases.filter((p) => !p.url).map((p) => `/projects/${p.slug}`)
];
