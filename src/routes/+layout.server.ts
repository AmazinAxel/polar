import { heroItems } from '#lib/config';

// For CF Pages support
export const prerender = true;

export function load() {
	return {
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
