<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import CoachingForm from '$lib/components/CoachingForm.svelte';
	import headshot from '$lib/assets/ryan.jpg';

	const title = 'Calisthenics Coaching — Park Workouts';
	const description =
		'One-on-one calisthenics coaching with Ryan. A weekly plan for your level and form checks on video, using a park and a pull-up bar.';

	const included = [
		{
			name: 'A plan for your week',
			detail: 'Workouts written for your level, the days you have and the equipment at your park.'
		},
		{
			name: 'Form checks',
			detail: 'Film your sets and send them over. I’ll tell you what to fix and how.'
		},
		{
			name: 'Changes as you progress',
			detail: 'The plan gets harder when you’re ready, and easier when life gets in the way.'
		}
	];

	const steps = [
		{ name: 'Tell me about you', detail: 'Fill in the form with your goal and where you are now.' },
		{
			name: 'We talk it through',
			detail: 'I’ll email you with questions, the price and next steps.'
		},
		{ name: 'You start training', detail: 'You get your first week, and we adjust from there.' }
	];
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={page.url.href} />

	<meta property="og:type" content="website" />
	<meta property="og:url" content={page.url.href} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content={new URL(headshot, page.url).href} />

	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={new URL(headshot, page.url).href} />
</svelte:head>

<div class="mx-auto w-full max-w-[1180px] px-[clamp(20px,5vw,64px)] pb-[clamp(60px,10vw,120px)]">
	<div class="pt-[clamp(26px,4vw,44px)] pb-[clamp(24px,4vw,44px)]">
		<a
			href={resolve('/')}
			class="text-muted hover:text-text inline-flex items-center gap-[9px] text-[13px] font-semibold tracking-[.05em] whitespace-nowrap uppercase transition-colors duration-200"
		>
			<svg
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2.2"
				stroke-linecap="round"
				stroke-linejoin="round"
				class="h-[15px] w-[15px]"
			>
				<path d="M19 12H5" />
				<path d="m12 19-7-7 7-7" />
			</svg>
			All workouts
		</a>
	</div>

	<section class="grid items-center gap-[clamp(28px,5vw,72px)] min-[800px]:grid-cols-[1.5fr_1fr]">
		<div>
			<h1
				class="text-[clamp(38px,5.6vw,66px)] leading-[1] font-semibold tracking-[-.035em] text-balance"
			>
				One-on-one calisthenics coaching
			</h1>
			<p class="mt-6 max-w-[54ch] text-[clamp(16.5px,1.6vw,19px)] leading-[1.6] text-[#3c3c38]">
				I’m Ryan. The workouts on this site are my own training, and I have lots of experience
				coaching other people too. Whether you want your first pull-up or your next hundred, I’ll
				build the plan and help you stick to it.
			</p>
			<a
				href="#start"
				class="bg-accent-deep mt-8 inline-block rounded-full px-6 py-3.5 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#385233]"
			>
				Ask about coaching
			</a>
		</div>
		<img
			src={headshot}
			alt="Ryan Roberts"
			width="720"
			height="900"
			class="aspect-[4/5] w-full max-w-[380px] rounded-[20px] object-cover min-[800px]:justify-self-end"
		/>
	</section>

	<section class="mt-[clamp(56px,8vw,96px)]">
		<h2 class="text-[clamp(26px,3.4vw,38px)] leading-[1.1] font-semibold tracking-[-.028em]">
			What you get
		</h2>
		<dl class="mt-7 grid gap-x-10 gap-y-7 min-[720px]:grid-cols-3">
			{#each included as item (item.name)}
				<div class="border-line border-t pt-4">
					<dt class="text-[18px] font-semibold tracking-[-.01em]">{item.name}</dt>
					<dd class="mt-1.5 text-[16px] leading-[1.6] text-[#3c3c38]">{item.detail}</dd>
				</div>
			{/each}
		</dl>
	</section>

	<section
		id="start"
		class="mt-[clamp(56px,8vw,96px)] grid scroll-mt-8 gap-[clamp(28px,5vw,72px)] min-[860px]:grid-cols-[1fr_1.3fr]"
	>
		<div>
			<h2 class="text-[clamp(26px,3.4vw,38px)] leading-[1.1] font-semibold tracking-[-.028em]">
				How to start
			</h2>
			<ol class="mt-6 grid gap-5">
				{#each steps as step, i (step.name)}
					<li class="flex gap-4">
						<span
							class="bg-accent-soft text-accent-deep grid h-8 w-8 shrink-0 place-items-center rounded-full text-[14px] font-semibold"
							>{i + 1}</span
						>
						<div>
							<div class="text-[16.5px] leading-8 font-semibold">{step.name}</div>
							<p class="text-[15px] leading-[1.6] text-[#3c3c38]">{step.detail}</p>
						</div>
					</li>
				{/each}
			</ol>
			<p class="mt-7 max-w-[46ch] text-[14px] leading-[1.6] text-[#5f5f59]">
				Coaching isn’t medical advice. If you have an injury or a health condition, check with a
				doctor before you start.
			</p>
		</div>
		<CoachingForm />
	</section>
</div>
