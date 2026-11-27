<script lang="ts">
	import PageSeo from '#lib/components/PageSeo.svelte';
	import CircularContact from '#lib/components/CircularContact.svelte';
	import { schema } from '#lib/components/json-ld/json-ld.ts';
	import { buildLocalizedPath, buildLocalizedUrl } from '#lib/functions/seo.ts';
	import { navigationCopy, sectorCopy } from '#lib/navigation.ts';
	import { expertiseHub, expertiseLabels } from '#lib/expertises.ts';
	import { expertiseHref } from '#lib/expertise-pages.ts';
	import { sectorExpertises, sectorLabels, sectorPath } from '#lib/sectors.ts';
	import { afterNavigate } from '$app/navigation';
	import { onDestroy } from 'svelte';
	import CaseVisual from '#lib/components/CaseVisual.svelte';
	import { caseImage } from '#lib/case-studies.ts';
	import SectorPhoto from '#lib/components/SectorPhoto.svelte';
	import FeaturedCase from '#lib/components/FeaturedCase.svelte';
	import { featuredCases, sectorPhoto } from '#lib/page-visuals.ts';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const page = $derived(data.page);
	const labels = $derived(data.labels);
	const label = $derived(sectorLabels[data.locale][data.id]);
	const root = $derived(buildLocalizedPath('/filieres', data.locale));
	const canonical = $derived(buildLocalizedUrl(sectorPath(data.id), data.locale));
	const expertises = $derived(sectorExpertises(data.id));
	const navigation = $derived(navigationCopy[data.locale]);
	const photo = $derived(sectorPhoto(data.id));
	const featured = $derived(data.projects.find((item) => item.id === featuredCases[data.id]));

	let activeSection = $state('');
	let scrollFrame = 0;
	function updateSection() {
		cancelAnimationFrame(scrollFrame);
		scrollFrame = requestAnimationFrame(() => {
			const threshold =
				(document.querySelector('.ce-topic-nav')?.getBoundingClientRect().bottom ?? 160) + 40;
			activeSection = page.sections[0]?.id ?? '';
			for (const section of page.sections) {
				const element = document.getElementById(section.id);
				if (element && element.getBoundingClientRect().top <= threshold) activeSection = section.id;
			}
		});
	}
	afterNavigate(updateSection);
	onDestroy(() => {
		if (scrollFrame) cancelAnimationFrame(scrollFrame);
	});
</script>

<svelte:window onscroll={updateSection} onresize={updateSection} />

<PageSeo
	title={page.metaTitle}
	description={page.metaDescription}
	{canonical}
	imageAlt="FDTI"
	structuredData={[
		schema('BreadcrumbList', {
			name: page.metaTitle,
			description: page.metaDescription,
			url: canonical,
			itemListElement: [
				{
					'@type': 'ListItem',
					position: 1,
					name: sectorCopy[data.locale].home,
					item: buildLocalizedUrl('/', data.locale)
				},
				{
					'@type': 'ListItem',
					position: 2,
					name: navigation.sectors,
					item: buildLocalizedUrl('/filieres', data.locale)
				},
				{ '@type': 'ListItem', position: 3, name: label, item: canonical }
			]
		})
	]}
/>

<header class="ce-hero ce-detail-hero">
	<div class="ce-shell hero-split">
		<div>
			<a class="ce-back" href={root}><span aria-hidden="true">←</span> {labels.back}</a>
			<p class="ce-eyebrow">{label}</p>
			<h1>{page.title}</h1>
			<p class="ce-lead">{page.description}</p>
			<p class="ce-audience">{page.audience}</p>
			<ul class="ce-terms">
				{#each page.terms as term, termIndex (termIndex)}<li>{term}</li>{/each}
			</ul>
		</div>
		{#if photo}
			<SectorPhoto class="hero-visual" src={photo} fetchpriority="high" />
		{/if}
	</div>
</header>

{#if featured}
	<FeaturedCase label={labels.featuredLabel} locale={data.locale} project={featured} />
{/if}

<div class="ce-section ce-detail-body">
	<div class="ce-shell ce-detail-layout">
		<aside class="ce-toc" id="sommaire">
			<nav aria-label={labels.contents}>
				<p class="ce-eyebrow">{labels.contents}</p>
				<ol>
					{#each page.sections as section, index (section.id)}
						<li>
							<a
								href={`#${section.id}`}
								aria-current={activeSection === section.id ? 'location' : undefined}
							>
								<span>0{index + 1}</span>{section.navLabel}
							</a>
						</li>
					{/each}
				</ol>
			</nav>
			<a
				class="ce-link"
				href="#contact"
				data-umami-event="contact_open"
				data-umami-event-placement={`sector_${data.id}_toc`}
			>
				{labels.contact}<span aria-hidden="true">↗</span>
			</a>
		</aside>
		<div class="ce-detail-content">
			<p class="ce-context">{page.context}</p>
			{#each page.sections as section, index (section.id)}
				<section class="ce-feature" id={section.id}>
					<p class="ce-feature-index" aria-hidden="true">0{index + 1}</p>
					<h2>{section.title}</h2>
					<p class="ce-situation">{section.situation}</p>
					<div class="ce-feature-grid">
						<div>
							<h3 class="ce-small-heading">{labels.actionLabel}</h3>
							<ol class="ce-actions-list">
								{#each section.actions as action, actionIndex (actionIndex)}<li>{action}</li>{/each}
							</ol>
						</div>
						<aside class="ce-data-card">
							<h3 class="ce-small-heading">{labels.dataLabel}</h3>
							<ul>
								{#each section.data as item, itemIndex (itemIndex)}<li>{item}</li>{/each}
							</ul>
						</aside>
					</div>
					<div class="ce-rule">
						<h3>{labels.ruleLabel}</h3>
						<p>{section.rule}</p>
					</div>
					<div class="ce-result">
						<h3>{labels.resultLabel}</h3>
						<p>{section.result}</p>
					</div>
					<a class="ce-return-to-contents" href="#sommaire">
						{labels.backToContents}<span aria-hidden="true">↑</span>
					</a>
				</section>
			{/each}
		</div>
	</div>
</div>

{#if data.projects.length}
	<section class="ce-section ce-related" aria-labelledby="sector-cases">
		<div class="ce-shell">
			<h2 id="sector-cases">{labels.casesTitle}</h2>
			<div class="ce-related-grid">
				{#each data.projects as project (project.id)}
					{@const projectImage = caseImage(project.id)}
					<a
						class="ce-clickable-card"
						href={buildLocalizedPath(`/realisations/${project.slug}`, data.locale)}
					>
						{#if projectImage}<CaseVisual
								class="card-visual"
								image={projectImage}
								loading="lazy"
							/>{/if}
						<span class="ce-eyebrow">{project.category}</span>
						<h3>{project.title}</h3>
						<p>{project.challenge}</p>
						<span class="ce-link">{navigation.work}<span aria-hidden="true">↗</span></span>
					</a>
				{/each}
			</div>
		</div>
	</section>
{/if}

<section class="ce-section ce-sector-expertises" aria-labelledby="sector-expertises">
	<div class="ce-shell">
		<h2 id="sector-expertises">{labels.expertisesTitle}</h2>
		<ul>
			{#each expertises as id (id)}
				<li>
					<a href={buildLocalizedPath(expertiseHref(id, data.locale), data.locale)}>
						<strong>{expertiseLabels[data.locale][id]}</strong>
						<span>{expertiseHub[data.locale].cards[id].need}</span>
					</a>
				</li>
			{/each}
		</ul>
	</div>
</section>

{#if data.faqs.length}
	<section class="ce-section ce-faq">
		<div class="ce-shell ce-heading-grid">
			<h2 class="ce-eyebrow">{labels.faqTitle}</h2>
			<div>
				{#each data.faqs.slice(0, 3) as faq (faq.question)}<article class="ce-faq-essential">
						<h3>{faq.question}</h3>
						<p>{faq.answer}</p>
					</article>{/each}
			</div>
		</div>
	</section>
{/if}

<CircularContact content={labels} eventPlacement={`sector_${data.id}_contact`} />

<style>
	.hero-split {
		display: grid;
		grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
		gap: 4rem;
		align-items: center;
	}
	.hero-split :global(.hero-visual) {
		aspect-ratio: 4 / 3;
		width: 100%;
	}
	.ce-related-grid :global(.card-visual) {
		margin: -30px -30px 24px;
		height: 200px;
	}
	.ce-audience {
		max-width: 75ch;
		margin-top: 1rem;
		font-size: 0.98rem;
		opacity: 0.85;
	}
	.ce-sector-expertises ul {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0 2.5rem;
		margin-top: 2rem;
	}
	.ce-sector-expertises a {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		padding: 1.1rem 0;
		border-top: 1px solid var(--color-line-cool-soft);
	}
	.ce-sector-expertises strong {
		font-weight: 700;
		text-decoration: underline;
		text-underline-offset: 4px;
	}
	.ce-sector-expertises span {
		color: var(--ce-muted);
		font-size: 0.95rem;
		line-height: 1.55;
	}
	@media (max-width: 1000px) {
		.hero-split {
			grid-template-columns: 1fr;
			gap: 2.5rem;
		}
	}
	@media (max-width: 760px) {
		.ce-sector-expertises ul {
			grid-template-columns: 1fr;
		}
	}
</style>
