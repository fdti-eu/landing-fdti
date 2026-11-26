import type { Lang } from '#lib/data.ts';
import { expertiseIds, type ExpertiseId } from '#lib/expertises.ts';

export const sectorIds = [
	'economie-circulaire',
	'automobile',
	'batteries',
	'emballages',
	'justice'
] as const;
export type SectorId = (typeof sectorIds)[number];

export const isSectorId = (value: string): value is SectorId =>
	(sectorIds as readonly string[]).includes(value);

export const sectorPath = (id: SectorId) => `/filieres/${id}`;

export const sectorLabels: Record<Lang, Record<SectorId, string>> = {
	fr: {
		'economie-circulaire': 'Économie circulaire',
		automobile: 'Automobile',
		batteries: 'Batteries',
		emballages: 'Emballages',
		justice: 'Justice'
	},
	en: {
		'economie-circulaire': 'Circular economy',
		automobile: 'Automotive',
		batteries: 'Batteries',
		emballages: 'Packaging',
		justice: 'Justice'
	},
	es: {
		'economie-circulaire': 'Economía circular',
		automobile: 'Automoción',
		batteries: 'Baterías',
		emballages: 'Envases',
		justice: 'Justicia'
	},
	de: {
		'economie-circulaire': 'Kreislaufwirtschaft',
		automobile: 'Automobil',
		batteries: 'Batterien',
		emballages: 'Verpackungen',
		justice: 'Justiz'
	},
	it: {
		'economie-circulaire': 'Economia circolare',
		automobile: 'Automotive',
		batteries: 'Batterie',
		emballages: 'Imballaggi',
		justice: 'Giustizia'
	}
};

/** Sector and expertise tags of each published case study, by case study id. */
export const caseTaxonomy: Record<string, { sectors: SectorId[]; expertises: ExpertiseId[] }> = {
	'1': {
		sectors: ['justice'],
		expertises: [
			'ia-documentaire',
			'agents-copilotes-ia',
			'api-integrations',
			'infrastructure-exploitation'
		]
	},
	'2': {
		sectors: ['automobile', 'economie-circulaire'],
		expertises: [
			'applications-web',
			'api-integrations',
			'automatisation-processus',
			'infrastructure-exploitation'
		]
	},
	'3': {
		sectors: ['batteries', 'economie-circulaire'],
		expertises: ['applications-web', 'api-integrations', 'automatisation-processus']
	},
	'4': { sectors: [], expertises: ['data-pilotage', 'applications-web'] },
	'5': { sectors: [], expertises: ['data-pilotage'] },
	'6': { sectors: [], expertises: ['data-pilotage'] },
	'7': { sectors: [], expertises: ['data-pilotage'] },
	'8': {
		sectors: ['batteries', 'economie-circulaire'],
		expertises: ['applications-web', 'automatisation-processus', 'api-integrations']
	},
	'9': {
		sectors: ['justice'],
		expertises: ['applications-web', 'ia-documentaire', 'infrastructure-exploitation']
	},
	'10': {
		sectors: ['automobile', 'economie-circulaire'],
		expertises: ['ia-documentaire', 'agents-copilotes-ia', 'applications-web']
	}
};

/** Expertise involved in a sector without published case studies. */
const proposedSectorExpertises: Partial<Record<SectorId, ExpertiseId[]>> = {
	emballages: ['applications-web', 'api-integrations', 'data-pilotage', 'automatisation-processus']
};

export const sectorCaseIds = (id: SectorId) =>
	Object.entries(caseTaxonomy)
		.filter(([, tags]) => tags.sectors.includes(id))
		.map(([caseId]) => caseId);

/** Expertise of a sector, in the canonical expertise order. */
export const sectorExpertises = (id: SectorId): ExpertiseId[] => {
	const used = new Set([
		...(proposedSectorExpertises[id] ?? []),
		...sectorCaseIds(id).flatMap((caseId) => caseTaxonomy[caseId]!.expertises)
	]);
	return expertiseIds.filter((expertise) => used.has(expertise));
};
