<script lang="ts">
	import type { Lang } from '#lib/data.ts';
	import { buildLocalizedPath } from '#lib/functions/seo.ts';
	import { navigationCopy } from '#lib/navigation.ts';
	import { buildSectorCards, type SectorSummaries } from '#lib/sectors.ts';

	interface Props {
		locale?: Lang;
		summaries?: SectorSummaries;
	}

	let { locale = 'fr', summaries = {} }: Props = $props();
	const nav = $derived(navigationCopy[locale]);
	const sectors = $derived(buildSectorCards(locale, summaries));
</script>

<section class="sectors-preview-section" id="sectors">
	<div class="section-heading">
		<div class="group"><h2>{nav.sectors}</h2></div>
		<h3>{nav.sectorIntro}</h3>
	</div>
	<div class="sectors-preview-grid">
		{#each sectors as sector (sector.path)}
			<a href={buildLocalizedPath(sector.path, locale)}>
				<h3>{sector.title}</h3>
				{#if sector.text}<p>{sector.text}</p>{/if}
			</a>
		{/each}
	</div>
</section>
