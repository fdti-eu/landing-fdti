import { error, redirect } from '@sveltejs/kit';
import { SUPPORTED_LOCALES, type Lang } from '#lib/data.ts';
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

/** Localized slugs of the former document analysis guides. */
const documentGuideSlugs: Record<Lang, string[]> = {
	fr: ['dossiers-et-controles', 'connaissance-et-veille', 'extraction-et-integration'],
	en: ['case-files-and-controls', 'knowledge-and-monitoring', 'extraction-and-integration'],
	es: ['expedientes-y-controles', 'conocimiento-y-vigilancia', 'extraccion-e-integracion'],
	de: ['akten-und-pruefungen', 'wissen-und-monitoring', 'extraktion-und-integration'],
	it: ['pratiche-e-controlli', 'conoscenza-e-monitoraggio', 'estrazione-e-integrazione']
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
function movedPaths(locale: Lang): Map<string, string> {
	const documents = expertiseHref('ia-documentaire', locale);
	const paths = new Map<string, string>([['/solutions', '/expertises']]);
	for (const [segment, id] of Object.entries(movedExpertises)) {
		paths.set(`/solutions/${segment}`, expertiseHref(id, locale));
		if (segment !== id) paths.set(`/expertises/${segment}`, expertiseHref(id, locale));
	}
	for (const slug of documentGuideSlugs[locale]) {
		paths.set(`/solutions/analyse-documentaire/${slug}`, documents);
		paths.set(`/expertises/analyse-documentaire/${slug}`, documents);
	}
	const [vehicles, batteries, topics] = circularTopicSlugs[locale];
	paths.set('/expertises/economie-circulaire', '/filieres/economie-circulaire');
	for (const root of ['/filieres/economie-circulaire', '/expertises/economie-circulaire']) {
		paths.set(`${root}/${vehicles}`, '/filieres/automobile');
		paths.set(`${root}/${batteries}`, '/filieres/batteries');
		paths.set(`${root}/${topics}`, '/filieres/economie-circulaire');
		paths.set(`${root}/rep-emballages`, '/filieres/emballages');
	}
	return paths;
}

/**
 * Prerendered redirects for existing bookmarks and search results, served by a route
 * whose URL is `prefix` followed by the parameters returned by `toParams`.
 */
export function legacyRedirects<P extends Record<string, string>>(
	prefix: string,
	toParams: (suffix: string) => P | undefined,
	toSuffix: (params: P) => string
) {
	return {
		entries() {
			return SUPPORTED_LOCALES.flatMap((local) =>
				[...movedPaths(local).keys()].flatMap((path) => {
					if (path !== prefix && !path.startsWith(`${prefix}/`)) return [];
					const params = toParams(path.slice(prefix.length + 1));
					if (!params) return [];
					return [{ local, ...params }, ...(local === 'fr' ? [params] : [])];
				})
			);
		},
		load({ params }: { params: P & { local?: string } }) {
			const locale = (params.local as Lang) || 'fr';
			const suffix = toSuffix(params);
			const target = movedPaths(locale).get(suffix ? `${prefix}/${suffix}` : prefix);
			if (!target) error(404, 'Not found');
			redirect(308, buildLocalizedPath(target, locale));
		}
	};
}

/** Redirects for a catch-all `[...legacy]` route below `prefix`. */
export const restRedirects = (prefix: string) =>
	legacyRedirects(
		prefix,
		(legacy) => ({ legacy }),
		({ legacy }) => legacy
	);
