import { getData, SUPPORTED_LOCALES, type Lang } from '#lib/data.ts';
import { buildSeoAlternatePaths } from '#lib/functions/seo.ts';
import type { PageLoad } from './$types';

export const prerender = true;
export const entries = () => SUPPORTED_LOCALES.map((local) => ({ local }));

export const load: PageLoad = async ({ params }) => {
	const locale = (params.local as Lang) || 'fr';
	const { Sectors } = await getData(locale);
	return {
		locale,
		alternatePaths: buildSeoAlternatePaths('/filieres'),
		hub: Sectors.hub,
		pages: Sectors.pages.map(({ id, group, summary }) => ({ id, group, summary }))
	};
};
