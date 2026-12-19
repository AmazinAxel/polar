<script lang="ts" module>
	// flurry-style icons (flurry ui/ICONS.md: 16 grid, 2 thick, 45deg only). Source of truth: static/media/icons/*.svg,
	// also served at amazinaxel.com/media/icons/ for other sites (the journal inlines them at build)
	const files = import.meta.glob('../../../static/media/icons/*.svg', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
	const d: Record<string, string> = Object.fromEntries(Object.entries(files).map(([path, svg]) =>
		[path.slice(path.lastIndexOf('/') + 1, -4), svg.match(/ d="([^"]+)"/)![1]]));
</script>

<script lang="ts">
	type Name = 'discord' | 'external' | 'source' | 'location' | 'clock' | 'calendar' | 'keyboard' | 'left' | 'right' | 'up' | 'down' | 'rss' | 'sitemap' | 'search';
	let { name, label }: { name: Name; label?: string } = $props();
</script>

<svg class="glyph" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : 'true'}>
	<path fill-rule="evenodd" d={d[name]}/>
</svg>
