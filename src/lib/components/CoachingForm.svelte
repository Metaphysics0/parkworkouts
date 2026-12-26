<script lang="ts">
	import { onMount } from 'svelte';

	let name = $state('');
	let email = $state('');
	let goal = $state('');
	let level = $state('None yet');
	let days = $state('3 days');
	let website = $state(''); // honeypot, hidden from people
	let status = $state<'idle' | 'sending' | 'sent' | 'error'>('idle');
	let errorMessage = $state('');
	// When the form became usable. The server ignores sends that come implausibly fast.
	let startedAt = 0;
	onMount(() => {
		startedAt = Date.now();
	});

	async function send(event: SubmitEvent) {
		event.preventDefault();
		status = 'sending';
		try {
			const response = await fetch('/api/contact', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					name,
					email,
					goal,
					level,
					days,
					website,
					elapsedMs: Date.now() - startedAt
				})
			});
			const result = await response.json().catch(() => ({}));
			if (!response.ok) throw new Error(result.error ?? 'The message didn’t go through.');
			status = 'sent';
		} catch (error) {
			errorMessage =
				error instanceof Error && !(error instanceof TypeError)
					? error.message
					: 'The message didn’t go through.';
			status = 'error';
		}
	}

	const card =
		'bg-surface rounded-[20px] p-[clamp(20px,3vw,30px)] shadow-[0_1px_2px_rgba(20,30,18,.05),0_10px_26px_rgba(20,30,18,.05)]';
	const label = 'grid content-start gap-1.5 text-[14px] font-semibold';
	const control =
		'w-full rounded-xl border border-[#8d8d86] bg-bg px-3.5 py-2.5 text-[16px] font-medium placeholder:text-[#6b6b65] focus-visible:border-accent-deep focus-visible:outline-2 focus-visible:outline-accent-deep';
	const select = `${control} appearance-none bg-no-repeat bg-[position:right_14px_center] pr-10`;
	const chevron = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23171715' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`;
</script>

{#if status === 'sent'}
	<div class="{card} grid min-h-[260px] content-center gap-2" role="status">
		<h3 class="text-[24px] leading-tight font-semibold tracking-[-.02em]">
			Sent. Thanks, {name.trim().split(' ')[0]}!
		</h3>
		<p class="text-[16px] leading-[1.6] text-[#3c3c38]">I’ll reply to {email}.</p>
	</div>
{:else}
	<!-- method="post" keeps the answers out of the URL if someone submits before the page is ready. -->
	<form class="{card} grid gap-4" method="post" onsubmit={send}>
		<div class="grid gap-4 min-[520px]:grid-cols-2">
			<label class={label}>
				Name
				<input class={control} name="name" bind:value={name} autocomplete="name" required />
			</label>
			<label class={label}>
				Email
				<input
					class={control}
					name="email"
					type="email"
					bind:value={email}
					autocomplete="email"
					required
				/>
			</label>
		</div>
		<label class={label}>
			What do you want to work on?
			<textarea
				class="{control} min-h-[120px] resize-y"
				name="goal"
				bind:value={goal}
				required
				placeholder="I want my first strict pull-up. I train at a park with bars and a bench."
			></textarea>
		</label>
		<div class="grid gap-4 min-[520px]:grid-cols-2">
			<label class={label}>
				Pull-ups in a row
				<select class={select} style:background-image={chevron} name="level" bind:value={level}>
					<option>None yet</option>
					<option>1–5</option>
					<option>6–15</option>
					<option>More than 15</option>
				</select>
			</label>
			<label class={label}>
				Days you can train
				<select class={select} style:background-image={chevron} name="days" bind:value={days}>
					<option>1–2 days</option>
					<option>3 days</option>
					<option>4 days</option>
					<option>5 or more days</option>
				</select>
			</label>
		</div>
		<label class="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
			Website
			<input bind:value={website} tabindex="-1" autocomplete="off" />
		</label>
		<button
			type="submit"
			disabled={status === 'sending'}
			class="bg-accent-deep mt-1 justify-self-start rounded-full px-6 py-3 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#385233] disabled:cursor-wait disabled:opacity-60"
		>
			{status === 'sending' ? 'Sending…' : 'Send request'}
		</button>
		{#if status === 'error'}
			<p class="text-[14px] font-medium text-[#b3370b]" role="alert">
				{errorMessage} Please try again in a minute.
			</p>
		{/if}
	</form>
{/if}
