// ============================================================
//  YOUR WORKOUTS
//  Add an entry per video. `id` is used in the URL (/workouts/<id>)
//  and `youtubeId` is the part after "watch?v=" in a YouTube link.
//  `description` is an array of paragraphs. Order here = grid order.
// ============================================================
export interface Workout {
	id: string;
	youtubeId: string;
	title: string;
	dur: string;
	level: string;
	description: string[];
}

export const workouts: Workout[] = [
	{
		id: 'B89Kl0SCdIs',
		youtubeId: 'B89Kl0SCdIs',
		title: 'Advanced Park Workout',
		dur: '30 min',
		level: 'Advanced',
		description: [
			'A demanding 30-minute park session built for experienced athletes — relentless pace, minimal rest and full-body output from the first rep to the last.'
		]
	}
];

export const getWorkout = (id: string) => workouts.find((w) => w.id === id);

// YouTube auto-generates these thumbnails for every video.
export const thumb = (youtubeId: string) => `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`;
export const thumbFallback = (youtubeId: string) => `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
