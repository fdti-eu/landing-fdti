import { getData, SUPPORTED_LOCALES, type Lang } from '#lib/data.ts';
import { buildSeoAlternatePaths } from '#lib/functions/seo.ts';
import type { PageLoad } from './$types';
export const prerender = true;
export const entries = () => SUPPORTED_LOCALES.map((local) => ({ local }));
export const load: PageLoad = async ({ params }) => {
	const locale = (params.local as Lang) || 'fr';
	const [vehicles, batteries] = (await getData(locale)).CircularEconomy.dossiers;
	return {
		locale,
		summaries: { vehicles: vehicles?.summary, batteries: batteries?.summary },
		alternatePaths: buildSeoAlternatePaths('/filieres')
	};
};
