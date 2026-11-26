<script lang="ts">
	import type { Lang } from '#lib/data.ts';
	import { buildLocalizedPath } from '#lib/functions/seo.ts';
	import { navigationCopy } from '#lib/navigation.ts';
	import { sectorIds, sectorLabels, sectorPath } from '#lib/sectors.ts';

	interface Props {
		locale?: Lang;
		summaries?: Record<string, string>;
	}

	let { locale = 'fr', summaries = {} }: Props = $props();
	const nav = $derived(navigationCopy[locale]);
</script>

<section class="sectors-preview-section" id="sectors">
	<div class="section-heading">
		<div class="group"><h2>{nav.sectors}</h2></div>
		<h3>{nav.sectorIntro}</h3>
	</div>
	<div class="sectors-preview-grid">
		{#each sectorIds as id (id)}
			<a href={buildLocalizedPath(sectorPath(id), locale)}>
				<h3>{sectorLabels[locale][id]}</h3>
				{#if summaries[id]}<p>{summaries[id]}</p>{/if}
			</a>
		{/each}
	</div>
</section>
