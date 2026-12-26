// ============================================================
//  YOUR WORKOUTS
//  Add an entry per video. `slug` is the SEO-friendly URL segment
//  (/workouts/<slug>), `youtubeId` is the part after "watch?v=" in a
//  YouTube link, and `id` is a stable internal key. `description` is an
//  array of paragraphs. Order here = grid order.
//
//  `plan` is the workout itself: how it's structured, how to rest, and the
//  moves in order (`movesTitle` is their heading, e.g. "Each round"). `scaling` lists easier versions, hardest first.
// ============================================================
export interface Move {
	name: string;
	reps: string;
	note?: string;
}

export interface Workout {
	id: string;
	slug: string;
	youtubeId: string;
	title: string;
	dur: string;
	level: string;
	description: string[];
	equipment: string[];
	plan: { format: string; rest: string; movesTitle: string; moves: Move[] };
	scaling: { name: string; detail: string }[];
}

export const workouts: Workout[] = [
	{
		id: 'B89Kl0SCdIs',
		slug: '100-navy-seal-pull-ups',
		youtubeId: 'B89Kl0SCdIs',
		title: '100 Navy Seal Burpee Pull Ups',
		dur: '30 min',
		level: 'Advanced',
		description: ['100 Navy seal burpee pull ups. Fucking brutal ass shit homie'],
		equipment: ['Pull-up bar'],
		plan: {
			format: '100 reps, one at a time. That adds up to 300 push-ups and 100 pull-ups.',
			rest: 'Stand and breathe between reps, then start the next one. Starting a rep about every 18 seconds gets you to 100 in 30 minutes.',
			movesTitle: 'Each rep',
			moves: [
				{ name: 'Push-ups', reps: '3', note: 'Chest close to the floor on each one.' },
				{
					name: 'Knee drives',
					reps: '2',
					note: 'One after the first push-up and one after the second.'
				},
				{
					name: 'Pull-up',
					reps: '1',
					note: 'Jump your feet in, stand up and go straight to the bar.'
				}
			]
		},
		scaling: [
			{ name: 'Fewer reps', detail: 'Do the same rep 50 times, or stop at 15 minutes.' },
			{
				name: 'Simpler burpee',
				detail: 'Do 1 push-up per rep and skip the knee drives. Keep the pull-up.'
			},
			{
				name: 'No pull-ups yet',
				detail: 'Jump to the top of the bar and lower yourself slowly, or do a row on a low bar.'
			}
		]
	}
];

export const getWorkoutBySlug = (slug: string) => workouts.find((w) => w.slug === slug);

// YouTube auto-generates these thumbnails for every video.
export const thumb = (youtubeId: string) => `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`;
export const thumbFallback = (youtubeId: string) =>
	`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
