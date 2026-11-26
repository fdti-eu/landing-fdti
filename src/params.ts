import { defineParams } from '@sveltejs/kit/params';
import { isSupportedLocale } from '#lib/data.ts';
import { isExpertiseId } from '#lib/expertises.ts';
import { isSectorId } from '#lib/sectors.ts';

export const params = defineParams({
	locale: (param) => (isSupportedLocale(param) ? param : undefined),
	expertise: (param) => (isExpertiseId(param) ? param : undefined),
	sector: (param) => (isSectorId(param) ? param : undefined)
});
