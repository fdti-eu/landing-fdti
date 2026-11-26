import { error } from '@sveltejs/kit';
import { getData, type Lang } from '#lib/data.ts';
import type { ExpertiseId } from '#lib/expertises.ts';
import {
	buildExpertiseAlternatePaths,
	expertiseIds,
	expertisePageLocales,
	expertisePages
} from '#lib/expertise-pages.ts';
import type { PageLoad } from './$types';

export const prerender = true;

export function entries() {
	return expertisePageLocales.flatMap((local) =>
		expertiseIds.flatMap((expertise) => [
			{ local, expertise },
			...(local === 'fr' ? [{ expertise }] : [])
		])
	);
}

export const load: PageLoad = async ({ params }) => {
	const locale = (params.local as Lang) || 'fr';
	const id = params.expertise as ExpertiseId;
	const content = expertisePages[locale];
	if (!content) error(404, 'Not found');

	const data = await getData(locale);
	return {
		locale,
		id,
		content,
		alternatePaths: buildExpertiseAlternatePaths(id),
		alternateLocales: expertisePageLocales,
		projects: data.GetUseCasesContent.use_case_list.map(({ id, title, slug }) => ({
			id,
			title,
			slug
		})),
		guides: content.pages[id].guides
			? {
					title: data.DocumentAnalysis.dossiersLabel,
					intro: data.DocumentAnalysis.dossiersIntro,
					link: data.DocumentAnalysis.detailLink,
					items: data.DocumentAnalysis.guides.map(({ slug, label, title, summary }) => ({
						slug,
						label,
						title,
						summary
					}))
				}
			: undefined
	};
};
