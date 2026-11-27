import type { ExpertiseId } from '#lib/expertises.ts';
import type { SectorId } from '#lib/sectors.ts';

/** Wide overview photograph of each sector, shown in anthracite and gold duotone. */
const SECTOR_PHOTOS: Partial<Record<SectorId, string>> = {
	'economie-circulaire': 'recycling-site-overview'
};

export const sectorPhoto = (id: SectorId) => {
	const file = SECTOR_PHOTOS[id];
	return file ? `/images/sectors/${file}.webp` : undefined;
};

/** Case study whose indicators are featured below the title of a page. */
export const featuredCases: Partial<Record<ExpertiseId | SectorId, string>> = {
	'ia-documentaire': '1',
	'economie-circulaire': '3'
};
