<script lang="ts">
	import { layers } from '#lib/snowboard';
	import Keys from "./Keys.svelte";
	import Modal from './Modal.svelte';
</script>

<Modal>
	{#snippet header()}Snowboard layout{/snippet}
	<div class="list">
		{#each layers as { name, hold, left, right }}
			<section>
				<h3>{name}</h3>
								<div class="board">
					{#each [left, right] as half, side}
						<div class="half">
							{#each half as row, r}
								{#each row as key, c}
									<kbd
										class:none={!key}
										class:held={hold && key === hold}
										style="grid-row: {r + 1}; grid-column: {r === 3 && side === 0 ? c + 4 : c + 1}"
									><Keys text={key}/></kbd>
								{/each}
							{/each}
						</div>
					{/each}
				</div>
			</section>
		{/each}
	</div>
</Modal>

<style>
	/* The dialog focuses the scroll area on open (for arrow keys): no ring around it */
	.list:focus-visible { outline: none; }

	.list {
		max-height: 60vh;
		overflow-y: auto;
		container-type: inline-size;
	}

	section + section { margin-top: var(--l); }

	h3 { margin: 0; padding-bottom: 0.5rem; }

	.board {
		display: flex;
		justify-content: center;
		gap: var(--l);
	}

	.half {
		display: grid;
		flex: 0 1 17rem;
		grid-template-columns: repeat(6, minmax(0, 1fr));
		align-content: start;
		gap: var(--s);
	}

	kbd {
		display: flex;
		align-items: center;
		justify-content: center;
		aspect-ratio: 1;
		padding: 0;
		font-size: min(0.75rem, 2.2cqi);
		overflow: hidden;
	}

	/* Phones: halves stacked, so keys stay legible */
	@container (max-width: 24rem) {
		.board { flex-direction: column; align-items: center; }
		.half { flex: none; width: 100%; max-width: 17rem; }
		kbd { font-size: min(0.75rem, 4cqi); }
	}

	.none { opacity: 0.3; }
	.held { border-color: var(--blue3); }
</style>
