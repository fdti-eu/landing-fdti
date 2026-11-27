<script lang="ts">
	import PageSeo from '#lib/components/PageSeo.svelte';
	import ExpertiseNav from '#lib/components/expertises/ExpertiseNav.svelte';
	import ExpertiseOptions from '#lib/components/expertises/ExpertiseOptions.svelte';
	import ExpertisePractices from '#lib/components/expertises/ExpertisePractices.svelte';
	import { navigationCopy } from '#lib/navigation.ts';
	import { expertiseLabels, expertisePath } from '#lib/expertises.ts';
	import { sectorExpertises, sectorIds, sectorLabels, sectorPath } from '#lib/sectors.ts';
	import { buildLocalizedPath, buildLocalizedUrl } from '#lib/functions/seo.ts';
	import CaseVisual from '#lib/components/CaseVisual.svelte';
	import { caseImage } from '#lib/case-studies.ts';
	import ExpertiseDiagram, { diagramIds } from '#lib/components/expertises/ExpertiseDiagram.svelte';
	import FeaturedCase from '#lib/components/FeaturedCase.svelte';
	import { featuredCases } from '#lib/page-visuals.ts';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const content = $derived(data.content);
	const page = $derived(content.pages[data.id]);
	const labels = $derived(expertiseLabels[data.locale]);
	const navigation = $derived(navigationCopy[data.locale]);
	const canonical = $derived(buildLocalizedUrl(expertisePath(data.id), data.locale));
	const featured = $derived(data.projects.find((item) => item.id === featuredCases[data.id]));
	const sectors = $derived(sectorIds.filter((id) => sectorExpertises(id).includes(data.id)));
	const proofs = $derived(
		page.proofs.flatMap((proof) => {
			const project = data.projects.find((item) => item.id === proof.projectId);
			return project ? [{ ...proof, project }] : [];
		})
	);
</script>

<PageSeo title={page.metaTitle} description={page.metaDescription} {canonical} imageAlt="FDTI" />

<div class="editorial-page expertise-page">
	<header class="editorial-hero">
		<div class="editorial-shell hero-split">
			<div>
				<a class="expertise-back" href={buildLocalizedPath('/expertises', data.locale)}>
					← {content.back}
				</a>
				<p class="editorial-kicker">{labels[data.id]}</p>
				<h1>{page.title}</h1>
				<p class="hero-lead">{page.lead}</p>
			</div>
			{#if diagramIds.includes(data.id)}
				<ExpertiseDiagram class="hero-visual" id={data.id} />
			{/if}
		</div>
	</header>

	{#if featured}
		<FeaturedCase label={content.featuredLabel} locale={data.locale} project={featured} />
	{/if}

	<section class="editorial-section editorial-shell" aria-labelledby="expertise-situations">
		<h2 id="expertise-situations">{content.situationsTitle}</h2>
		<div class="editorial-numbered-grid">
			{#each page.situations as situation, index (situation)}
				<article>
					<span aria-hidden="true">0{index + 1}</span>
					<h3>{situation.title}</h3>
					<p>{situation.text}</p>
				</article>
			{/each}
		</div>
	</section>

	<ExpertiseOptions
		title={content.optionsTitle}
		intro={page.optionsIntro}
		whenLabel={content.whenLabel}
		impactLabel={content.impactLabel}
		options={page.options}
	/>

	{#if page.examples}
		<section class="editorial-section editorial-shell" aria-labelledby="expertise-examples">
			<h2 id="expertise-examples">{page.examples.title}</h2>
			<p class="section-intro">{page.examples.intro}</p>
			<div class="editorial-numbered-grid">
				{#each page.examples.items as item, index (item)}
					<article>
						<span aria-hidden="true">0{index + 1}</span>
						<h3>{item.title}</h3>
						<p>{item.text}</p>
					</article>
				{/each}
			</div>
		</section>
	{/if}

	{#if page.method}
		<section class="editorial-section editorial-fields" aria-labelledby="expertise-method">
			<div class="editorial-shell">
				<h2 id="expertise-method">{page.method.title}</h2>
				<ol class="method-steps">
					{#each page.method.steps as step, stepIndex (stepIndex)}
						<li>
							<h3>{step.title}</h3>
							<p>{step.text}</p>
						</li>
					{/each}
				</ol>
				<p class="method-note">{page.method.note}</p>
			</div>
		</section>
	{/if}

	<section class="editorial-section editorial-shell delivery" aria-labelledby="expertise-delivery">
		<div>
			<h2 id="expertise-delivery">{content.deliverablesTitle}</h2>
			<ul class="deliverables">
				{#each page.deliverables as item, itemIndex (itemIndex)}<li>{item}</li>{/each}
			</ul>
		</div>
		<div>
			<h2 id="expertise-proofs">{content.proofsTitle}</h2>
			<ul class="proofs" aria-labelledby="expertise-proofs">
				{#each proofs as proof (proof.projectId)}
					{@const proofImage = caseImage(proof.projectId)}
					<li class:with-image={proofImage}>
						{#if proofImage}<CaseVisual
								class="proof-visual"
								image={proofImage}
								loading="lazy"
							/>{/if}
						<p>{proof.text}</p>
						<a href={buildLocalizedPath(`/realisations/${proof.project.slug}`, data.locale)}>
							{proof.project.title} <span aria-hidden="true">↗</span>
						</a>
					</li>
				{/each}
			</ul>
			{#if page.proofNote}<p class="proof-note">{page.proofNote}</p>{/if}
			{#if sectors.length}
				<p class="sector-links">
					<span>{content.sectorsLabel}</span>
					{#each sectors as sector (sector)}
						<a href={buildLocalizedPath(sectorPath(sector), data.locale)}>
							{sectorLabels[data.locale][sector]}
						</a>
					{/each}
				</p>
			{/if}
		</div>
	</section>

	<ExpertisePractices title={content.practicesTitle} practices={content.practices} />

	<ExpertiseNav title={content.otherFamiliesTitle} locale={data.locale} current={data.id} />

	<section class="editorial-cta">
		<div class="editorial-shell">
			<p class="editorial-cta-copy">{content.ctaText}</p>
			<a
				href="#contact"
				data-umami-event="contact_open"
				data-umami-event-placement={`expertise_${data.id}`}
			>
				{navigation.contact} <span aria-hidden="true">↗</span>
			</a>
		</div>
	</section>
</div>

<style>
	.hero-split {
		display: grid;
		grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
		gap: 4rem;
		align-items: center;
	}
	.hero-split h1 {
		font-size: clamp(36px, 4.2vw, 60px);
	}
	.hero-lead {
		font-size: 19px;
		line-height: 1.65;
		max-width: 800px;
		margin-top: 28px;
		color: var(--color-text-on-dark);
	}
	.hero-split :global(.hero-visual) {
		aspect-ratio: 4 / 3;
		width: 100%;
	}
	.proofs li.with-image {
		display: grid;
		grid-template-columns: 132px minmax(0, 1fr);
		column-gap: 1.25rem;
	}
	.proofs li.with-image > :global(.proof-visual) {
		grid-row: span 2;
		width: 132px;
		height: 96px;
	}
	.expertise-back {
		display: inline-block;
		margin-bottom: 2rem;
		font-size: 0.9rem;
	}
	h2 {
		font-size: clamp(1.6rem, 2.8vw, 2.4rem);
		font-weight: 700;
		line-height: 1.2;
		letter-spacing: -0.03em;
		margin-bottom: 2rem;
	}
	.section-intro {
		max-width: 68ch;
		font-size: 1.1rem;
		line-height: 1.7;
		margin: -0.5rem 0 2.5rem;
		color: var(--color-text-body);
	}
	.method-steps {
		list-style: decimal-leading-zero;
		padding-left: 2rem;
		border-bottom: 1px solid var(--color-line-warm-strong);
	}
	.method-steps li {
		padding: 1.5rem 0 1.5rem 1rem;
		border-top: 1px solid var(--color-line-warm-strong);
	}
	.method-steps h3 {
		font-size: 1.25rem;
		font-weight: 700;
		margin-bottom: 0.6rem;
	}
	.method-steps p {
		max-width: 75ch;
		line-height: 1.7;
		color: var(--color-text-body);
	}
	.method-note {
		max-width: 85ch;
		margin-top: 2rem;
		font-size: 0.95rem;
		line-height: 1.7;
		color: var(--color-text-body);
	}
	.delivery {
		display: grid;
		grid-template-columns: 1fr 1.15fr;
		gap: 5rem;
	}
	.deliverables {
		list-style: disc;
		padding-left: 1.2rem;
	}
	.deliverables li {
		margin-bottom: 0.8rem;
		line-height: 1.6;
	}
	.proofs li {
		padding: 1.3rem 0;
		border-top: 1px solid var(--color-line-cool-soft);
	}
	.proofs li:last-child {
		border-bottom: 1px solid var(--color-line-cool-soft);
	}
	.proofs p {
		line-height: 1.65;
		margin-bottom: 0.6rem;
	}
	.proofs a {
		font-size: 0.92rem;
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 4px;
	}
	.proof-note {
		margin-top: 1.2rem;
		font-size: 0.9rem;
		line-height: 1.6;
		color: var(--color-text-slate-muted);
	}
	.sector-links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem 1.2rem;
		margin-top: 1.6rem;
		font-size: 0.92rem;
	}
	.sector-links span {
		color: var(--color-text-slate-muted);
	}
	.sector-links a {
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 4px;
	}
	a:focus-visible {
		outline: 2px solid var(--color-accent-text);
		outline-offset: 5px;
	}
	.editorial-hero a:focus-visible {
		outline-color: var(--color-yellow);
	}
	@media (max-width: 1000px) {
		.hero-split {
			grid-template-columns: 1fr;
			gap: 2.5rem;
		}
		.delivery {
			grid-template-columns: 1fr;
			gap: 3.5rem;
		}
	}
</style>
