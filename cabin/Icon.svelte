<script lang="ts">
	// An icon (icons.ts) inline, glowing like text (cabin.css .glyph). With a label it is read out, else hidden
	import { paths, type IconName } from './icons.ts';
	let { name, label }: { name: IconName; label?: string } = $props();
</script>

<svg class="glyph" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : 'true'}><path fill-rule="evenodd" d={paths[name]}/></svg>
