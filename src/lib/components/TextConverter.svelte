<script lang="ts">
	import Icon from 'cabin/Icon.svelte';
	import MoreInfo from '#lib/components/moreInfo.svelte';
	import Modal from './Modal.svelte';
	import { isTouch } from '#lib/shell.svelte';

	let inputText = $state('');
	let outputText = $state('');
	let textType = $state(false);
	let scriptType = $state(2);
	let autoCopy = $state(true);

	const normalAlphabet = 'abcdefghijklmnopqrstuvwxyz*';
	const altTextChars = 'ᴀʙᴄᴅᴇғɢʜɪᴊᴋʟᴍɴoᴘǫʀsᴛᴜᴠᴡxʏᴢ⋆';
	const defaultTextChars = 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴoᴘꞯʀsᴛᴜᴠᴡxʏᴢ⋆';

	const scriptChars = '0123456789+-=()';
	const superChars = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾';
	const subChars = '₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎';

	// Pairs map a to b; the first pair wins for duplicate keys
	const toMap = (from: string, to: string) => new Map([...from].map((c, i) => [c, to[i]] as const).reverse());

	let toSmall = $derived(new Map([
		...toMap(normalAlphabet, textType ? altTextChars : defaultTextChars),
		...(scriptType == 2 ? [] : toMap(scriptChars, scriptType == 1 ? subChars : superChars))
	]));
	let toNormal = $derived(new Map([
		...toMap(textType ? altTextChars : defaultTextChars, normalAlphabet),
		...toMap(scriptType == 1 ? subChars : superChars, scriptChars)
	]));

	let inputArea: HTMLTextAreaElement;
	$effect(() => { if (!isTouch()) inputArea.focus(); });

	let copyTimeout: ReturnType<typeof setTimeout>;
	function queueCopy() {
		clearTimeout(copyTimeout);
		copyTimeout = setTimeout(() => navigator.clipboard.writeText(outputText), 500);
	}

	function convertText(forward = true) {
		const source = forward ? inputText : outputText;
		const map = forward ? toSmall : toNormal;
		let apostrophe = false, quotation = false;

		const result = (forward ? source.toLowerCase() : source).replace(/['"]|[^]/g, (c) =>
			c == "'" ? ((apostrophe = !apostrophe) ? '‘' : '’') :
			c == '"' ? ((quotation = !quotation) ? '“' : '”') : map.get(c) ?? c);

		if (forward) outputText = result; else inputText = result;
		if (source && autoCopy) queueCopy();
	}
</script>
<style>
	label, .row { display: flex; align-items: center; gap: var(--m); margin: var(--m) 0; }

	.inputs { display: flex; flex-direction: column; align-items: center; gap: var(--s); }
	textarea { height: 120px; }
	input[type="range"] { width: 90px; }
</style>

<Modal>
	{#snippet header()}MC small text converter{/snippet}
	<label>
		<input type="checkbox" bind:checked={textType} onchange={() => convertText()}>
		<MoreInfo>Use alternate text style{#snippet tip()}<img src="/media/tools/textconverter/texttypepreview.avif" alt="Shows difference between the text type function">{/snippet}</MoreInfo>
	</label>

	<div class="row">
		<MoreInfo>Subscript{#snippet tip()}<img src="/media/tools/textconverter/subtext-demo.avif" alt="Subscript text demo">{/snippet}</MoreInfo>
		<input type="range" style:--value={(scriptType - 1) / 2} aria-label="Text position" aria-valuetext={["Subscript", "Normal", "Superscript"][scriptType - 1]} min="1" bind:value={scriptType} max="3" oninput={() => convertText()}>
		<MoreInfo>Superscript{#snippet tip()}<img src="/media/tools/textconverter/supertext-demo.avif" alt="Superscript text demo">{/snippet}</MoreInfo>
	</div>
	<label>
		<input type="checkbox" bind:checked={autoCopy}>
		<MoreInfo>Auto copy small text on change{#snippet tip()}This may spam your clipboard history{/snippet}</MoreInfo>
	</label>

	<div class="inputs">
		<textarea bind:this={inputArea} bind:value={inputText} oninput={() => convertText()} placeholder="Normal text"aria-label="Normal text"></textarea>
		<Icon name="down"/>
		<textarea bind:value={outputText} oninput={() => convertText(false)} placeholder="Small text"aria-label="Small text"></textarea>
	</div>
</Modal>
