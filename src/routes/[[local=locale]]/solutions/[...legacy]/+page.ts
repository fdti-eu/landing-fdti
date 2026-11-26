import { legacyRedirects } from '#lib/legacy-paths.ts';
import type { EntryGenerator, PageLoad } from './$types';

export const prerender = true;

const redirects = legacyRedirects('/solutions');

export const entries: EntryGenerator = redirects.entries;
export const load: PageLoad = redirects.load;
