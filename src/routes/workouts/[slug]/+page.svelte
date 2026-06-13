<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { activeId } from '$lib/stores';
	import { thumb, thumbFallback } from '$lib/workouts';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const w = $derived(data.workout);

	let playing = $state(false);

	// Keep the shared hero element pointed at this workout so back-navigation
	// (link, browser back, or a fresh deep-link) still morphs cleanly.
	$effect(() => {
		$activeId = w.id;
	});

	// Start with the thumbnail so the morph has matching media, then drop in the
	// autoplaying embed once the view transition has had time to settle.
	onMount(() => {
		const t = setTimeout(() => (playing = true), 600);
		return () => clearTimeout(t);
	});

	function onImgError(e: Event) {
		const img = e.currentTarget as HTMLImageElement;
		if (img.dataset.fellback) return;
		img.dataset.fellback = '1';
		img.src = thumbFallback(w.youtubeId);
	}
</script>

<svelte:head>
	<title>{w.title} — Park Workouts</title>
	<meta name="description" content={w.description[0] ?? 'Park workout'} />
	<link rel="canonical" href={page.url.href} />

	<meta property="og:type" content="video.other" />
	<meta property="og:url" content={page.url.href} />
	<meta property="og:title" content="{w.title} — Park Workouts" />
	<meta property="og:description" content={w.description[0] ?? 'Park workout'} />
	<meta property="og:image" content={thumb(w.youtubeId)} />
	<meta property="og:video" content="https://www.youtube-nocookie.com/embed/{w.youtubeId}" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="{w.title} — Park Workouts" />
	<meta name="twitter:description" content={w.description[0] ?? 'Park workout'} />
	<meta name="twitter:image" content={thumb(w.youtubeId)} />

	{@html `<script type="application/ld+json">${JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'VideoObject',
		name: w.title,
		description: w.description[0] ?? '',
		thumbnailUrl: thumb(w.youtubeId),
		embedUrl: `https://www.youtube-nocookie.com/embed/${w.youtubeId}`
	})}</script>`}
</svelte:head>

<section class="min-h-screen">
	<div class="mx-auto w-full max-w-[1180px] px-[clamp(20px,5vw,64px)]">
		<div class="pt-[clamp(26px,4vw,44px)] pb-[clamp(16px,2.5vw,26px)]">
			<a
				href="/"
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

		<article class="mx-auto max-w-[920px] pb-[clamp(60px,10vw,120px)]">
			<div
				class="relative aspect-video w-full overflow-hidden rounded-[18px] bg-[#0c0d0b] shadow-[0_24px_60px_rgba(20,30,18,.16)]"
				style:view-transition-name="hero"
			>
				{#if playing}
					<iframe
						class="absolute inset-0 h-full w-full border-0"
						src="https://www.youtube-nocookie.com/embed/{w.youtubeId}?autoplay=1&rel=0&modestbranding=1"
						title={w.title}
						allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
						allowfullscreen
					></iframe>
				{:else}
					<button
						type="button"
						onclick={() => (playing = true)}
						aria-label="Play video"
						class="absolute inset-0 block h-full w-full"
					>
						<img
							class="absolute inset-0 h-full w-full object-cover"
							src={thumb(w.youtubeId)}
							alt=""
							onerror={onImgError}
						/>
						<span
							class="absolute inset-0 m-auto grid h-[78px] w-[78px] place-items-center rounded-full bg-white/90 shadow-[0_6px_22px_rgba(20,30,18,.22)] backdrop-blur-[3px]"
						>
							<svg viewBox="0 0 24 24" class="fill-accent ml-1 h-6 w-6">
								<path d="M8 5v14l11-7z" />
							</svg>
						</span>
					</button>
				{/if}
			</div>

			<div class="mt-[clamp(28px,4vw,44px)] max-w-[680px]">
				<p class="text-accent-deep mb-4 text-xs font-bold tracking-[.14em] uppercase">Park Workout</p>
				<h2 class="text-[clamp(28px,4.4vw,48px)] leading-[1.04] font-semibold tracking-[-.028em]">
					{w.title}
				</h2>
				<div class="border-line mt-[26px] mb-[30px] flex border-y">
					<div class="py-4 pr-7">
						<div class="text-muted text-[11px] font-bold tracking-[.12em] uppercase">Duration</div>
						<div class="mt-[5px] text-lg font-semibold tracking-[-.01em]">{w.dur}</div>
					</div>
					<div class="border-line border-l py-4 pr-7 pl-7">
						<div class="text-muted text-[11px] font-bold tracking-[.12em] uppercase">Difficulty</div>
						<div class="mt-[5px] text-lg font-semibold tracking-[-.01em]">{w.level}</div>
					</div>
				</div>
				{#each w.description as p, i (i)}
					<p class="mt-4 text-[16.5px] leading-[1.72] text-[#3c3c38] first:mt-0">{p}</p>
				{/each}
			</div>
		</article>
	</div>
</section>
