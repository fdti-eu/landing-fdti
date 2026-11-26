<script lang="ts">
	import PageSeo from '#lib/components/PageSeo.svelte';
	import { navigationCopy } from '#lib/navigation.ts';
	import { expertiseHub, expertiseIds, expertiseLabels } from '#lib/expertises.ts';
	import { expertiseHref } from '#lib/expertise-pages.ts';
	import { sectorIds, sectorLabels, sectorPath } from '#lib/sectors.ts';
	import { buildLocalizedPath, buildLocalizedUrl } from '#lib/functions/seo.ts';
	import CaseVisual from '#lib/components/CaseVisual.svelte';
	import { pageImage } from '#lib/page-visuals.ts';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const content = $derived(expertiseHub[data.locale]);
	const labels = $derived(expertiseLabels[data.locale]);
	const navigation = $derived(navigationCopy[data.locale]);
	const canonical = $derived(buildLocalizedUrl('/expertises', data.locale));
</script>

<PageSeo title={content.metaTitle} description={content.description} {canonical} imageAlt="FDTI" />

<div class="editorial-page expertises-page">
	<header class="editorial-hero">
		<div class="editorial-shell">
			<p class="editorial-kicker">{content.label}</p>
			<h1>{content.title}</h1>
			<p>{content.intro}</p>
		</div>
	</header>
	<div class="editorial-shell expertise-grid">
		{#each expertiseIds as id, index (id)}
			{@const card = content.cards[id]}
			{@const href = buildLocalizedPath(expertiseHref(id, data.locale), data.locale)}
			{@const visual = pageImage(id)}
			<section {id} class="expertise-card" aria-labelledby={`${id}-title`}>
				{#if visual}<CaseVisual class="card-visual" image={visual} loading="lazy" />{/if}
				<p class="expertise-number" aria-hidden="true">0{index + 1}</p>
				<h2 id={`${id}-title`}><a {href}>{labels[id]}</a></h2>
				<p class="need">{card.need}</p>
				<h3>{content.deliverables}</h3>
				<ul>
					{#each card.deliverables as item, itemIndex (itemIndex)}<li>{item}</li>{/each}
				</ul>
				<a class="detail-link" {href}>{content.pageLink} <span aria-hidden="true">→</span></a>
			</section>
		{/each}
	</div>
	<section class="editorial-section editorial-shell sector-link">
		<p class="editorial-kicker">{navigation.sectors}</p>
		<h2>{content.sectorsTitle}</h2>
		<p>{content.sectorsText}</p>
		<ul class="sector-list">
			{#each sectorIds as id (id)}
				<li>
					<a href={buildLocalizedPath(sectorPath(id), data.locale)}>
						{sectorLabels[data.locale][id]} <span aria-hidden="true">→</span>
					</a>
				</li>
			{/each}
		</ul>
	</section>
	<section class="editorial-cta">
		<div class="editorial-shell">
			<p class="editorial-cta-copy">{content.ctaText}</p>
			<a
				href="#contact"
				data-umami-event="contact_open"
				data-umami-event-placement="expertises_contact"
			>
				{navigation.contact} <span aria-hidden="true">↗</span>
			</a>
		</div>
	</section>
</div>

<style>
	.expertise-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 2.5rem;
		padding-top: 3rem;
		padding-bottom: 4rem;
	}
	.expertise-card {
		display: flex;
		flex-direction: column;
		background: var(--color-white);
		border-top: 3px solid var(--color-surface-deep);
		padding: 2rem;
		scroll-margin-top: 115px;
	}
	.expertise-card :global(.card-visual) {
		margin: -2rem -2rem 1.5rem;
		height: 220px;
	}
	.expertise-number {
		color: var(--color-text-slate-soft);
		font-size: 0.8rem;
		margin: 0 0 1rem;
	}
	.expertise-card h2 {
		font-size: clamp(1.3rem, 2vw, 1.7rem);
		line-height: 1.25;
		margin: 0 0 1.25rem;
		letter-spacing: -0.02em;
	}
	.expertise-card .need {
		color: var(--color-text-slate);
		margin-bottom: 1.5rem;
	}
	.expertise-card h3 {
		text-transform: uppercase;
		letter-spacing: 0.09em;
		font-size: 0.7rem;
		font-weight: 700;
		margin: 0 0 0.8rem;
	}
	.expertise-card ul {
		list-style: disc;
		padding-left: 1.2rem;
		margin: 0 0 1.5rem;
	}
	.expertise-card li {
		padding-left: 0.2rem;
		margin-bottom: 0.5rem;
		font-size: 0.95rem;
	}
	.detail-link {
		display: inline-block;
		margin-top: auto;
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 4px;
	}
	.sector-link h2 {
		font-size: clamp(1.5rem, 3vw, 2.2rem);
		line-height: 1.25;
		max-width: 900px;
		margin-bottom: 1.5rem;
	}
	.sector-link p {
		max-width: 900px;
	}
	.sector-list {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem 2rem;
		margin-top: 1.5rem;
	}
	.sector-list a {
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 4px;
	}
	a:focus-visible {
		outline: 2px solid var(--color-accent-text);
		outline-offset: 5px;
	}
	@media (max-width: 900px) {
		.expertise-grid {
			gap: 1.5rem;
		}
		.expertise-card {
			padding: 1.5rem;
		}
		.expertise-card :global(.card-visual) {
			margin: -1.5rem -1.5rem 1.25rem;
			height: 190px;
		}
	}
	@media (max-width: 640px) {
		.expertise-grid {
			grid-template-columns: 1fr;
			padding-top: 2rem;
		}
		.expertise-card {
			scroll-margin-top: 100px;
		}
	}
</style>
