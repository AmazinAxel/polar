// Flurry-style icons (flurry ui/ICONS.md: 16 grid, 2 thick, 45deg only), one file each in icons/: also served at
// amazinaxel.com/media/icons/ for other sites. Read at build time, so pages carry them inline: no requests
const files = import.meta.glob('./icons/*.svg', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

/** Icon name -> its path's d attribute */
export const paths: Record<string, string> = Object.fromEntries(Object.entries(files).map(([file, svg]) =>
	[file.slice(8, -4), svg.match(/ d="([^"]+)"/)![1]]));

export type IconName = 'calendar' | 'chevron' | 'clock' | 'discord' | 'document' | 'down' | 'external' | 'keyboard' | 'left' | 'location'
	| 'new-list' | 'plus' | 'redo' | 'right' | 'rss' | 'search' | 'sitemap' | 'source' | 'trash' | 'undo' | 'up' | 'view';

/** Arrow keys written as characters (keybinds, prose) -> [icon, spoken label] */
export const arrows: Record<string, [IconName, string]> = { '←': ['left', 'Left'], '↑': ['up', 'Up'], '→': ['right', 'Right'], '↓': ['down', 'Down'] };

/** An icon as markup, for HTML built outside Svelte (markdown). Same output as Icon.svelte */
export const glyph = (name: IconName, label?: string) =>
	`<svg class="glyph" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}><path fill-rule="evenodd" d="${paths[name]}"/></svg>`;
