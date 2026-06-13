import { error } from '@sveltejs/kit';
import { getWorkout, workouts } from '$lib/workouts';
import type { PageLoad, EntryGenerator } from './$types';

export const load: PageLoad = ({ params }) => {
	const workout = getWorkout(params.id);
	if (!workout) throw error(404, 'Workout not found');
	return { workout };
};

// Tell the prerenderer which /workouts/<id> pages to generate.
export const entries: EntryGenerator = () => workouts.map((w) => ({ id: w.id }));
