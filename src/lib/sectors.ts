import type { Lang } from '#lib/data.ts';
import { expertiseOffers } from '#lib/expertise-offers.ts';
import { navigationCopy, sectorCopy, sectorPaths } from '#lib/navigation.ts';

export type SectorSummaries = { vehicles?: string; batteries?: string };
export type SectorCard = { title: string; text?: string; path: string };

const circularPath = '/filieres/economie-circulaire';

export function buildSectorCards(locale: Lang, summaries: SectorSummaries = {}): SectorCard[] {
	const nav = navigationCopy[locale];
	const copy = sectorCopy[locale];
	return [
		{ title: nav.circular, text: copy.circularIntro, path: circularPath },
		{
			title: nav.vehicles,
			text: summaries.vehicles,
			path: `${circularPath}/${sectorPaths[locale].vehicles}`
		},
		{
			title: nav.batteries,
			text: summaries.batteries,
			path: `${circularPath}/${sectorPaths[locale].batteries}`
		},
		{
			title: nav.packaging,
			text: expertiseOffers[locale].packaging.description,
			path: `${circularPath}/rep-emballages`
		},
		{ title: copy.justice, text: copy.justiceIntro, path: '/filieres/justice' }
	];
}
