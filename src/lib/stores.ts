import { writable } from 'svelte/store';

// Tracks which card launched the detail view, so the matching grid thumbnail
// and the detail player can share a `view-transition-name` and morph into /
// out of each other across route changes.
export const activeId = writable<string | null>(null);
