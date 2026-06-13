// ============================================================
//  YOUR WORKOUTS
//  Add an entry per video. `slug` is the SEO-friendly URL segment
//  (/workouts/<slug>), `youtubeId` is the part after "watch?v=" in a
//  YouTube link, and `id` is a stable internal key. `description` is an
//  array of paragraphs. Order here = grid order.
// ============================================================
export interface Workout {
	id: string;
	slug: string;
	youtubeId: string;
	title: string;
	dur: string;
	level: string;
	description: string[];
}

export const workouts: Workout[] = [
	{
		id: 'B89Kl0SCdIs',
		slug: '100-navy-seal-pull-ups',
		youtubeId: 'B89Kl0SCdIs',
		title: '100 Navy Seal Pull Ups',
		dur: '30 min',
		level: 'Advanced',
		description: [
			'A demanding 30-minute park session built for experienced athletes — relentless pace, minimal rest and full-body output from the first rep to the last.'
		]
	}
];

export const getWorkoutBySlug = (slug: string) => workouts.find((w) => w.slug === slug);

// YouTube auto-generates these thumbnails for every video.
export const thumb = (youtubeId: string) => `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`;
export const thumbFallback = (youtubeId: string) =>
	`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
