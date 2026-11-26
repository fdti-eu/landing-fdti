import { legacyRedirects } from '#lib/legacy-paths.ts';
import { isSectorId } from '#lib/sectors.ts';
import type { EntryGenerator, PageLoad } from './$types';

export const prerender = true;

// Former circular economy topics, now served by their own sector pages.
const redirects = legacyRedirects(
	'/filieres',
	(suffix) => {
		const [sector, topic, ...rest] = suffix.split('/');
		return sector && isSectorId(sector) && topic && !rest.length ? { sector, topic } : undefined;
	},
	({ sector, topic }) => `${sector}/${topic}`
);

export const entries: EntryGenerator = redirects.entries;
export const load: PageLoad = redirects.load;
