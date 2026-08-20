import { error } from '@sveltejs/kit';
import { getModel, models } from '$lib/data/models';
import type { EntryGenerator, PageLoad } from './$types';

/**
 * Tells SvelteKit's prerenderer which `[model]` slugs exist, so every
 * product page (`/breeze`, `/horizon`, `/x`) is statically generated at build time.
 */
export const entries: EntryGenerator = () => models.map((m) => ({ model: m.slug }));

/**
 * Loads the model matching the `[model]` route param, plus the "next"
 * model (used for the "Next machine" band at the bottom of the page),
 * wrapping around to the first model after the last.
 */
export const load: PageLoad = ({ params }) => {
	const model = getModel(params.model);
	if (!model) error(404, 'No such machine');

	const idx = models.findIndex((m) => m.slug === model.slug);
	const next = models[(idx + 1) % models.length];
	return { model, next };
};
