<script lang="ts">
	import type { PageData } from './$types';
	import { buildLocalizedPath, buildLocalizedUrl } from '#lib/functions/seo.ts';
	import { isSectorId, sectorChildren, sectorLabels, sectorPath } from '#lib/sectors.ts';
	import PageSeo from '#lib/components/PageSeo.svelte';

	let { data }: { data: PageData } = $props();
	const hub = $derived(data.hub);
	const pages = $derived(data.pages.filter((page) => isSectorId(page.id)));
	const label = (id: string) => (isSectorId(id) ? sectorLabels[data.locale][id] : id);
	const href = (id: string) =>
		buildLocalizedPath(isSectorId(id) ? sectorPath(id) : '/filieres', data.locale);
</script>

<PageSeo
	title={hub.metaTitle}
	description={hub.metaDescription}
	canonical={buildLocalizedUrl('/filieres', data.locale)}
	openGraph={false}
/>
<div class="editorial-page sectors-page">
	<header class="editorial-hero">
		<div class="editorial-shell">
			<h1>{hub.title}</h1>
			<p>{hub.intro}</p>
		</div>
	</header>
	<section class="editorial-section editorial-shell">
		<div class="sector-grid">
			{#each pages as page (page.id)}
				<a
					class="sector-card"
					class:wide={isSectorId(page.id) && sectorChildren(page.id).length > 0}
					href={href(page.id)}
				>
					{#if page.group === 'circular'}
						<span class="editorial-kicker">{hub.circularLabel}</span>
					{:else}
						<span class="editorial-kicker" aria-hidden="true">&nbsp;</span>
					{/if}
					<h2>{label(page.id)}</h2>
					<p>{page.summary}</p>
					<span class="sector-arrow" aria-hidden="true">→</span>
				</a>
			{/each}
		</div>
	</section>
	<section class="editorial-section editorial-shell other-sectors">
		<h2>{hub.otherTitle}</h2>
		<p>{hub.otherText}</p>
		<p class="other-links">
			<a href={buildLocalizedPath('/expertises', data.locale)}>{hub.otherExpertises} →</a>
			<a href={buildLocalizedPath('/realisations', data.locale)}>{hub.otherWork} →</a>
		</p>
	</section>
</div>

<style>
	.sector-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1.5rem;
	}
	.sector-card.wide {
		grid-column: 1 / -1;
		background: var(--color-surface-green);
	}
	.sector-card {
		display: flex;
		flex-direction: column;
		gap: 0.8rem;
		padding: 1.75rem;
		background: var(--color-white);
		border-top: 3px solid var(--color-surface-deep);
	}
	.sector-card:hover {
		border-top-color: var(--color-accent-text-hover);
	}
	.sector-card h2 {
		font-size: 1.35rem;
		font-weight: 700;
	}
	.sector-card p {
		line-height: 1.6;
		color: var(--color-text-body);
	}
	.sector-arrow {
		margin-top: auto;
		font-weight: 600;
	}
	.other-sectors {
		border-top: 1px solid var(--color-line-neutral);
	}
	.other-sectors h2 {
		font-size: 1.35rem;
		font-weight: 700;
		margin-bottom: 0.75rem;
	}
	.other-sectors p {
		max-width: 75ch;
		line-height: 1.65;
	}
	.other-links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 2rem;
		margin-top: 1.25rem;
	}
	.other-links a {
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 4px;
	}
	a:focus-visible {
		outline: 2px solid var(--color-accent-text);
		outline-offset: 5px;
	}
	@media (max-width: 900px) {
		.sector-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
