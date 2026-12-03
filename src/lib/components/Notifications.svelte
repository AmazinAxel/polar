<script lang="ts">
	import { shell, dismiss, touch } from '#lib/shell.svelte';

	// Always open (an empty stack takes no space), so the live region below stays rendered and
	// announces. Re-raised only when a modal opens or closes, so notes stay above the dialog
	const raise = (el: HTMLElement) => {
		shell.modal;
		el.hidePopover();
		el.showPopover();
	};

	const last = $derived(shell.notes.at(-1));
</script>

<div class="stack" popover="manual" {@attach raise}>
	<!-- Screen readers hear each new note; keyed so a repeat ("IP copied" twice) is read again -->
	<div class="sr-only" role="status">{#key last?.id}{last ? `${last.summary}. ${last.body ?? ''}` : ''}{/key}</div>
	{#each shell.notes as n (n.id)}
		<div class="note">
			<button class="close" aria-label="Close notification" onclick={() => dismiss(n.id)}>×</button>
			<strong>{n.summary}</strong>
			{#if n.body}<p>{n.body}</p>{/if}
			{#if n.actions.length}
				<div class="actions">
					{#each n.actions as a}
						<button disabled={a.mobileOnly && !touch} onclick={() => { a.run(); dismiss(n.id); }}>{a.label}</button>
					{/each}
				</div>
			{/if}
			{#if n.tip}
				<hr class="tip" />
				<p class="tip dim">
					You can press <code>c</code> to hide this notification{#if n.actions[0]}{' '}or <code>m</code> to use the button{/if} just like in Flurry!!
				</p>
			{/if}
		</div>
	{/each}
</div>

<style>
	.stack {
		inset: 0 0 auto auto;
		margin: 0;
		padding: 0;
		border: 0;
		background: none;
		overflow: visible;
	}

	.stack:has(.note) {
		display: flex;
		flex-direction: column-reverse;
		z-index: 10;
	}

	.close {
		position: absolute;
		top: 5px;
		right: 5px;
		width: 44px;
		height: 44px;
		padding: 0;
		border: 0;
		background: none;
		color: var(--blue2);
		font-size: calc(var(--l) * 2);
		line-height: 44px;
		text-align: center;
	}

	/* With a mouse, c clears notes: the × stays hidden but reachable, shown on keyboard focus */
	@media not (pointer: coarse) {
		.close:not(:focus-visible) { clip-path: inset(50%); }
	}

	@media (pointer: coarse) and (min-width: 40rem) {
		.stack { inset: auto 0 0 auto; }
	}

	@media (pointer: coarse) and (max-width: 40rem) {
		.stack { inset: auto 0 0 0; margin: 0 auto; width: max-content; }
	}

	@media (pointer: coarse) {
		.tip { display: none; }
	}
	hr.tip { margin: 0.5rem 0; }

	.note {
		position: relative;
		display: flex;
		flex-direction: column;
		width: 280px;
		margin: 5px 5px 0 var(--l);
		padding: calc(var(--l) - var(--s)) var(--l) var(--l);
		background: var(--dark1);
		border: var(--b) solid var(--dark4);
	}

	strong {
		display: block;
		font-size: 18px;
	}

	p { margin: 0; }

	.actions {
		display: flex;
		gap: var(--b);
		padding-top: var(--m);
	}

	.actions button {
		flex: 1;
		min-width: 0;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.actions button:disabled {
		opacity: 1;
	}
</style>
