export const prerender = true;
// fully static: no client JS anywhere (nothing on the site is interactive; the docs sidebar toggle is CSS-only)
export const csr = false;

// Build date as "MM/DD/YYYY HH:MM TZ" in Pacific time (same as polar), e.g. "12/18/2026 12:15 PST"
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

export function load() {
	return { date: formatDate(new Date()) };
}
