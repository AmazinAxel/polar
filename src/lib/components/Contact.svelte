<script lang="ts">
	import { Turnstile } from 'svelte-turnstile';
	import { notify, isTouch } from '#lib/shell.svelte';
	import Modal from './Modal.svelte';

	let buttonText = $state('Send message');
	let sending = $state(false);
	let reset = $state<() => void>();

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		if (sending) return;
		sending = true;
		buttonText = 'Sending message...';

		try {
			const res = await fetch('https://contact.amazinaxel.workers.dev', {
				method: 'POST',
				body: new FormData(event.target as HTMLFormElement)
			});
			if (res.ok) {
				buttonText = 'Message sent';
				notify('Message sent', 'Thanks for reaching out!');
			} else {
				buttonText = 'Resubmit';
				const text = (await res.text().catch(() => '')).slice(0, 200);
				notify('Message not sent', text || `Error ${res.status}`);
			}
		} catch (err) {
			buttonText = 'Resubmit';
			notify('Message not sent', err instanceof Error && err.message ? err.message : 'Network error');
		} finally {
			sending = false;
			reset?.();
		}
	}
</script>

<Modal>
	{#snippet header()}Contact{/snippet}
	<p>You can chat with me at <code>@amazinaxel</code> on Discord. Otherwise you may use this form! Please include a contact method if you would like a reply.</p>
	<form method="POST" onsubmit={handleSubmit}>
		<!-- svelte-ignore a11y_autofocus -->
		<input type="text" name="title" placeholder="Subject"aria-label="Subject" autofocus={!isTouch()}/>
		<textarea name="message" placeholder="Message"aria-label="Message"></textarea>
		<div class="captcha"><Turnstile siteKey="0x4AAAAAAAEGFTl2ESubJ-n9" theme="dark" appearance="interaction-only" bind:reset/></div>
		<button type="submit" disabled={sending}>{buttonText}</button>
	</form>
</Modal>

<style>
	p { margin: 0; }

	form {
		display: flex;
		flex-direction: column;
		gap: var(--m);
	}

	.captcha {
		display: flex;
		justify-content: center;
	}

	textarea {
		height: 150px;
	}
</style>
