import { error } from '@sveltejs/kit';
import { getData, SUPPORTED_LOCALES, type Lang } from '#lib/data.ts';
import { buildSeoAlternatePaths } from '#lib/functions/seo.ts';
import {
	sectorCaseIds,
	sectorChildren,
	sectorIds,
	sectorParents,
	sectorPath,
	type SectorId
} from '#lib/sectors.ts';
import { sortCaseCards } from '#lib/case-studies.ts';
import type { PageLoad } from './$types';

export const prerender = true;

export function entries() {
	return SUPPORTED_LOCALES.flatMap((local) =>
		sectorIds.flatMap((sector) => [{ local, sector }, ...(local === 'fr' ? [{ sector }] : [])])
	);
}

export const load: PageLoad = async ({ params, depends }) => {
	depends('app:locale');
	const locale = (params.local as Lang) || 'fr';
	const id = params.sector as SectorId;
	const data = await getData(locale);
	const page = data.Sectors.pages.find((item) => item.id === id);
	if (!page) error(404, 'Sector not found');
	const caseIds = sectorCaseIds(id);
	return {
		locale,
		id,
		page,
		labels: data.Sectors.labels,
		parent: sectorParents[id],
		children: sectorChildren(id).map((child) => ({
			id: child,
			summary: data.Sectors.pages.find((item) => item.id === child)?.summary ?? ''
		})),
		faqs: sectorParents[id] || sectorChildren(id).length ? data.Sectors.faqs : [],
		alternatePaths: buildSeoAlternatePaths(sectorPath(id)),
		projects: sortCaseCards(
			data.GetUseCasesContent.use_case_list.filter((item) => caseIds.includes(item.id))
		).map(({ id, slug, title, challenge, category }) => ({ id, slug, title, challenge, category }))
	};
};
