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

// Build date as "MM-DD-YYYY HH:MMAM/PM TZ" in Pacific time, e.g. "12-18-2026 12:15PM PST"
function formatDate(d: Date) {
	const parts = new Intl.DateTimeFormat('en-US', {
		timeZone: 'US/Pacific',
		month: '2-digit',
		day: '2-digit',
		year: 'numeric',
		hour: 'numeric',
		minute: '2-digit',
		hourCycle: 'h23',
		timeZoneName: 'short'
	}).formatToParts(d);
	const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
	return `${get('month')}/${get('day')}/${get('year')} ${get('hour')}:${get('minute')} ${get('timeZoneName')}`;
}

let entries: Promise<{ title: string; url: string }[]> | undefined;

export async function load() {
	return {
		journal: await (entries ??= journalEntries()),
		hero: Math.floor(Math.random() * heroItems.length),
		date: formatDate(new Date())
	};
}
