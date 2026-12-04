import { heroItems } from '#lib/config';

// For CF Pages support
export const prerender = true;

const journal = 'https://journal.amazinaxel.com';

// Every journal entry for the launcher, from the journal's RSS feed (it lists all of them).
// Fetched once per build (prerendered), so the launcher never waits on the network
async function journalEntries() {
	const rss = await (await fetch(`${journal}/rss.xml`)).text();
	const text = (s: string) => s.replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&');
	return [...rss.matchAll(/<item>\s*<title>([^<]*)<\/title>\s*<link>([^<]*)<\/link>/g)]
		.map(([, title, url]) => ({ title: text(title), url }));
}

let entries: Promise<{ title: string; url: string }[]> | undefined;

export async function load() {
	return {
		journal: await (entries ??= journalEntries()),
		hero: Math.floor(Math.random() * heroItems.length),
		date: new Date().toLocaleString('en-US', {
			timeZone: 'US/Pacific',
			weekday: 'long',
			year: 'numeric',
			month: 'long',
			day: 'numeric',

			hour: 'numeric',
			minute: 'numeric',
			hour12: true,
			timeZoneName: 'short'
		})
	};
}
