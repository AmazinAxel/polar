// one docs tree: Borealis overview is /docs, everything else /docs/<project>[/<page>]
export const href = (p: { project: string; page: string }) =>
	p.project === 'borealis' && !p.page ? '/docs' : `/docs/${p.project}${p.page ? `/${p.page}` : ''}`;
