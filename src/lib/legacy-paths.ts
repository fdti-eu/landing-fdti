import { error, redirect } from '@sveltejs/kit';
import { getData, SUPPORTED_LOCALES, type Lang } from '#lib/data.ts';
import { buildLocalizedPath } from '#lib/functions/seo.ts';
import { expertiseHref } from '#lib/expertise-pages.ts';
import type { ExpertiseId } from '#lib/expertises.ts';

/** Expertise previously published under another path segment. */
const movedExpertises: Record<string, ExpertiseId> = {
	'applications-web': 'applications-web',
	'api-integrations': 'api-integrations',
	'data-pilotage': 'data-pilotage',
	'infrastructure-exploitation': 'infrastructure-exploitation',
	'automatisation-agents': 'agents-copilotes-ia',
	'analyse-documentaire': 'ia-documentaire'
};

/** Localized slugs of the former circular economy topics: vehicles, batteries, documents. */
const circularTopicSlugs: Record<Lang, [string, string, string]> = {
	fr: ['vehicules', 'batteries', 'documents-et-integrations'],
	en: ['vehicules', 'batteries', 'documents-et-integrations'],
	es: ['vehiculos', 'baterias', 'documentos-e-integraciones'],
	de: ['fahrzeuge', 'batterien', 'dokumente-und-integrationen'],
	it: ['veicoli-fuori-uso', 'batterie', 'documenti-e-integrazioni']
};

/** Published paths that moved, mapped to their current path, for one locale. */
async function movedPaths(locale: Lang): Promise<Map<string, string>> {
	const guides = (await getData(locale)).DocumentAnalysis.guides;
	const paths = new Map<string, string>([['/solutions', '/expertises']]);
	for (const [segment, id] of Object.entries(movedExpertises)) {
		paths.set(`/solutions/${segment}`, expertiseHref(id, locale));
		if (segment !== id) paths.set(`/expertises/${segment}`, expertiseHref(id, locale));
	}
	for (const { slug } of guides) {
		const target = `/expertises/ia-documentaire/${slug}`;
		paths.set(`/solutions/analyse-documentaire/${slug}`, target);
		paths.set(`/expertises/analyse-documentaire/${slug}`, target);
	}
	const [vehicles, batteries, documents] = circularTopicSlugs[locale];
	for (const root of ['/filieres/economie-circulaire', '/expertises/economie-circulaire']) {
		paths.set(root, '/filieres');
		paths.set(`${root}/${vehicles}`, '/filieres/automobile');
		paths.set(`${root}/${batteries}`, '/filieres/batteries');
		paths.set(`${root}/${documents}`, '/filieres/batteries');
		paths.set(`${root}/rep-emballages`, '/filieres/emballages');
	}
	return paths;
}

/** Prerendered redirects below a route prefix, for existing bookmarks and search results. */
export function legacyRedirects(prefix: string) {
	const legacyEntries = async (locale: Lang) =>
		[...(await movedPaths(locale)).keys()]
			.filter((path) => path === prefix || path.startsWith(`${prefix}/`))
			.map((path) => path.slice(prefix.length + 1));

	return {
		async entries() {
			return (
				await Promise.all(
					SUPPORTED_LOCALES.map(async (local) =>
						(await legacyEntries(local)).flatMap((legacy) => [
							{ local, legacy },
							...(local === 'fr' ? [{ legacy }] : [])
						])
					)
				)
			).flat();
		},
		async load({ params }: { params: { local?: string; legacy?: string } }) {
			const locale = (params.local as Lang) || 'fr';
			const path = params.legacy ? `${prefix}/${params.legacy}` : prefix;
			const target = (await movedPaths(locale)).get(path);
			if (!target) error(404, 'Not found');
			redirect(308, buildLocalizedPath(target, locale));
		}
	};
}
