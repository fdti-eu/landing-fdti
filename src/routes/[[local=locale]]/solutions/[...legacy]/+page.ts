import { restRedirects } from '#lib/legacy-paths.ts';
import type { EntryGenerator, PageLoad } from './$types';

export const prerender = true;

const redirects = restRedirects('/solutions');

export const entries: EntryGenerator = redirects.entries;
export const load: PageLoad = redirects.load;
