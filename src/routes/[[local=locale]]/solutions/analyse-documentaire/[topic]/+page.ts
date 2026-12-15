import { error, redirect } from '@sveltejs/kit';
import { getData, SUPPORTED_LOCALES } from '#lib/data.ts';
import { buildLocalizedPath } from '#lib/functions/seo.ts';
import type { PageLoad } from './$types';

export const prerender = true;

// Former document analysis topic pages now live on the hub page.
export async function entries() {
	return (
		await Promise.all(
			SUPPORTED_LOCALES.map(async (local) => {
				const content = (await getData(local)).DocumentAnalysis;
				return content.guides.flatMap(({ slug }) => [
					{ local, topic: slug },
					...(local === 'fr' ? [{ topic: slug }] : [])
				]);
			})
		)
	).flat();
}

export const load: PageLoad = async ({ params, parent }) => {
	const { content, locale } = await parent();
	if (!content.guides.some(({ slug }) => slug === params.topic)) error(404, 'Topic not found');
	redirect(308, buildLocalizedPath('/solutions/analyse-documentaire', locale));
};
