import type { Lang } from '#lib/data.ts';
import { expertiseIds, type ExpertiseId } from '#lib/expertises.ts';

export const sectorIds = ['automobile', 'batteries', 'emballages', 'justice'] as const;
export type SectorId = (typeof sectorIds)[number];

export const isSectorId = (value: string): value is SectorId =>
	(sectorIds as readonly string[]).includes(value);

export const sectorPath = (id: SectorId) => `/filieres/${id}`;

/** Sectors grouped under the circular economy heading. */
export const circularSectorIds: SectorId[] = ['automobile', 'batteries', 'emballages'];

export const sectorLabels: Record<Lang, Record<SectorId, string>> = {
	fr: {
		automobile: 'Automobile',
		batteries: 'Batteries',
		emballages: 'Emballages',
		justice: 'Justice'
	},
	en: {
		automobile: 'Automotive',
		batteries: 'Batteries',
		emballages: 'Packaging',
		justice: 'Justice'
	},
	es: {
		automobile: 'Automoción',
		batteries: 'Baterías',
		emballages: 'Envases',
		justice: 'Justicia'
	},
	de: {
		automobile: 'Automobil',
		batteries: 'Batterien',
		emballages: 'Verpackungen',
		justice: 'Justiz'
	},
	it: {
		automobile: 'Automotive',
		batteries: 'Batterie',
		emballages: 'Imballaggi',
		justice: 'Giustizia'
	}
};

/** Sector and expertise tags of each published case study, by case study id. */
export const caseTaxonomy: Record<string, { sector?: SectorId; expertises: ExpertiseId[] }> = {
	'1': {
		sector: 'justice',
		expertises: [
			'ia-documentaire',
			'agents-copilotes-ia',
			'api-integrations',
			'infrastructure-exploitation'
		]
	},
	'2': {
		sector: 'automobile',
		expertises: [
			'applications-web',
			'api-integrations',
			'automatisation-processus',
			'infrastructure-exploitation'
		]
	},
	'3': {
		sector: 'batteries',
		expertises: ['applications-web', 'api-integrations', 'automatisation-processus']
	},
	'4': { expertises: ['data-pilotage', 'applications-web'] },
	'5': { expertises: ['data-pilotage'] },
	'6': { expertises: ['data-pilotage'] },
	'7': { expertises: ['data-pilotage'] },
	'8': {
		sector: 'batteries',
		expertises: ['applications-web', 'automatisation-processus', 'api-integrations']
	},
	'9': {
		sector: 'justice',
		expertises: ['applications-web', 'ia-documentaire', 'infrastructure-exploitation']
	},
	'10': {
		sector: 'automobile',
		expertises: ['ia-documentaire', 'agents-copilotes-ia', 'applications-web']
	}
};

/** Expertise involved in a sector without published case studies. */
const proposedSectorExpertises: Partial<Record<SectorId, ExpertiseId[]>> = {
	emballages: ['applications-web', 'api-integrations', 'data-pilotage', 'automatisation-processus']
};

export const sectorCaseIds = (id: SectorId) =>
	Object.entries(caseTaxonomy)
		.filter(([, tags]) => tags.sector === id)
		.map(([caseId]) => caseId);

/** Expertise of a sector, in the canonical expertise order. */
export const sectorExpertises = (id: SectorId): ExpertiseId[] => {
	const used = new Set(
		proposedSectorExpertises[id] ??
			sectorCaseIds(id).flatMap((caseId) => caseTaxonomy[caseId]!.expertises)
	);
	return expertiseIds.filter((expertise) => used.has(expertise));
};
