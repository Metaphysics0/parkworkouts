<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { workouts, thumb, thumbFallback } from '$lib/workouts';
	import { activeId } from '$lib/stores';

	const ogImage = workouts[0] ? thumb(workouts[0].youtubeId) : undefined;

	// Swap to the lower-res thumbnail if maxres 404s (not every video has one).
	function onImgError(e: Event, youtubeId: string) {
		const img = e.currentTarget as HTMLImageElement;
		if (img.dataset.fellback) return;
		img.dataset.fellback = '1';
		img.src = thumbFallback(youtubeId);
	}
</script>

<svelte:head>
	<title>Park Workouts</title>
	<meta name="description" content="Ryan's handpicked park workouts." />
	<link rel="canonical" href={page.url.href} />

	<meta property="og:type" content="website" />
	<meta property="og:url" content={page.url.href} />
	<meta property="og:title" content="Park Workouts" />
	<meta property="og:description" content="Ryan's handpicked park workouts." />
	{#if ogImage}<meta property="og:image" content={ogImage} />{/if}

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Park Workouts" />
	<meta name="twitter:description" content="Ryan's handpicked park workouts." />
	{#if ogImage}<meta name="twitter:image" content={ogImage} />{/if}
</svelte:head>

<section class="mx-auto w-full max-w-[1180px] px-[clamp(20px,5vw,64px)]">
	<header
		class="flex flex-wrap items-end justify-between gap-x-8 gap-y-6 pt-[clamp(28px,5vw,56px)] pb-[clamp(24px,4vw,40px)]"
	>
		<div>
			<h1 class="text-[clamp(40px,6.5vw,74px)] leading-[.98] font-semibold tracking-[-.035em]">
				Park Workouts
			</h1>
			<p class="text-muted mt-3.5 text-[clamp(15px,1.5vw,19px)] font-medium tracking-[.01em]">
				Ryan's handpicked park workouts
			</p>
		</div>
		<a
			href={resolve('/coaching')}
			class="bg-accent-deep rounded-full px-5 py-3 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#385233]"
		>
			Get coaching
		</a>
	</header>

	<div
		class="grid grid-cols-1 gap-[clamp(20px,2.2vw,34px)] pb-[clamp(32px,6vw,64px)] min-[440px]:grid-cols-2 min-[720px]:grid-cols-3 min-[1000px]:grid-cols-4"
	>
		{#each workouts as w (w.id)}
			<a
				href={resolve('/workouts/[slug]', { slug: w.slug })}
				onclick={() => ($activeId = w.id)}
				class="group bg-surface flex w-full flex-col rounded-[20px] p-2.5 text-left shadow-[0_1px_2px_rgba(20,30,18,.05),0_10px_26px_rgba(20,30,18,.05)] transition-[transform,box-shadow] duration-700 ease-[cubic-bezier(.22,.61,.36,1)] hover:-translate-y-1 hover:shadow-[0_4px_8px_rgba(20,30,18,.06),0_26px_50px_rgba(20,30,18,.13)]"
			>
				<div
					class="relative aspect-[9/16] overflow-hidden rounded-xl bg-[#e8ede9]"
					style:view-transition-name={$activeId === w.id ? 'hero' : 'none'}
				>
					<img
						class="absolute inset-0 h-full w-full object-cover"
						src={thumb(w.youtubeId)}
						alt={w.title}
						onerror={(e) => onImgError(e, w.youtubeId)}
					/>
					<span
						class="absolute inset-0 m-auto grid h-[58px] w-[58px] place-items-center rounded-full bg-white/90 shadow-[0_6px_22px_rgba(20,30,18,.22)] backdrop-blur-[3px] transition-transform duration-400 ease-[cubic-bezier(.22,.61,.36,1)] group-hover:scale-105 group-hover:bg-white"
					>
						<svg viewBox="0 0 24 24" class="fill-accent ml-0.5 h-[18px] w-[18px]">
							<path d="M8 5v14l11-7z" />
						</svg>
					</span>
					<span
						class="absolute right-2.5 bottom-2.5 rounded-[7px] bg-[rgba(20,24,18,.6)] px-2 py-1 text-[11px] font-semibold tracking-[.02em] text-white backdrop-blur-[3px]"
					>
						{w.dur}
					</span>
				</div>
				<div class="px-2 pt-3.5 pb-2">
					<h3 class="text-base leading-[1.25] font-semibold tracking-[-.01em]">{w.title}</h3>
					<span
						class="bg-accent-soft text-accent-deep mt-2.5 inline-block rounded-full px-[11px] py-1 text-xs font-semibold"
					>
						{w.dur} · {w.level}
					</span>
				</div>
			</a>
		{/each}
	</div>
</section>
