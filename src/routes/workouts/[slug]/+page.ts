import { error } from '@sveltejs/kit';
import { getWorkoutBySlug, workouts } from '$lib/workouts';
import type { PageLoad, EntryGenerator } from './$types';

export const load: PageLoad = ({ params }) => {
	const workout = getWorkoutBySlug(params.slug);
	if (!workout) throw error(404, 'Workout not found');
	return { workout };
};

// Tell the prerenderer which /workouts/<slug> pages to generate.
export const entries: EntryGenerator = () => workouts.map((w) => ({ slug: w.slug }));
