import { caseImage, type CaseFocus, type CaseImage } from '#lib/case-studies.ts';
import type { ExpertiseId } from '#lib/expertises.ts';
import type { SectorId } from '#lib/sectors.ts';

/** Photograph of an expertise or sector page and the gold element framed by the site. */
const PAGE_IMAGES: Partial<Record<ExpertiseId | SectorId, { file: string; focus: CaseFocus }>> = {
	'ia-documentaire': {
		file: 'document-control',
		focus: { x: 43, y: 27.5, width: 14, height: 22.5 }
	},
	'economie-circulaire': {
		file: 'returnable-crates',
		focus: { x: 32, y: 35, width: 36.5, height: 33.5 }
	}
};

/** Case study whose photograph illustrates a page that has no photograph of its own yet. */
const FALLBACK_CASES: Partial<Record<ExpertiseId | SectorId, string>> = {
	'applications-web': '2',
	'api-integrations': '3',
	'data-pilotage': '7',
	'automatisation-processus': '8',
	'agents-copilotes-ia': '10',
	'infrastructure-exploitation': '4',
	automobile: '2',
	batteries: '8',
	emballages: '6',
	justice: '1'
};

export const pageImage = (id: ExpertiseId | SectorId): CaseImage | undefined => {
	const entry = PAGE_IMAGES[id];
	if (entry) return { src: `/images/pages/${entry.file}.webp`, focus: entry.focus };
	return caseImage(FALLBACK_CASES[id]);
};
