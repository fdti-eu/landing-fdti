<script lang="ts">
	import PageSeo from '#lib/components/PageSeo.svelte';
	import ContactLink from '#lib/components/ContactLink.svelte';
	import CircularContact from '#lib/components/CircularContact.svelte';
	import SolutionFamilyNav from '#lib/components/solutions/SolutionFamilyNav.svelte';
	import SolutionOptions from '#lib/components/solutions/SolutionOptions.svelte';
	import SolutionPractices from '#lib/components/solutions/SolutionPractices.svelte';
	import { solutionPages } from '#lib/solution-pages.ts';
	import { schema } from '#lib/components/json-ld/json-ld.ts';
	import { buildLocalizedPath, buildLocalizedUrl } from '#lib/functions/seo.ts';
	import type { Lang } from '#lib/data.ts';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const content = $derived(data.content);
	const canonical = $derived(buildLocalizedUrl('/solutions/analyse-documentaire', data.locale));
	// This page also serves the "AI & document processing" solution family.
	const family = $derived(solutionPages[data.locale]);
	const labels: Record<Lang, { home: string; expertise: string; imageAlt: string }> = {
		fr: { home: 'Accueil', expertise: 'Expertises', imageAlt: 'FDTI - IA, code et données' },
		en: { home: 'Home', expertise: 'Expertise', imageAlt: 'FDTI - AI, code and data' },
		es: { home: 'Inicio', expertise: 'Especialidades', imageAlt: 'FDTI - IA, código y datos' },
		de: { home: 'Startseite', expertise: 'Kompetenzen', imageAlt: 'FDTI - KI, Code und Daten' },
		it: {
			home: 'Pagina iniziale',
			expertise: 'Competenze',
			imageAlt: 'FDTI - IA, codice e dati'
		}
	};
	const copy = $derived(labels[data.locale]);
</script>

<PageSeo
	title={content.metaTitle}
	description={content.metaDescription}
	{canonical}
	imageAlt={copy.imageAlt}
	structuredData={[
		schema('BreadcrumbList', {
			name: content.metaTitle,
			description: content.metaDescription,
			url: canonical,
			itemListElement: [
				{
					'@type': 'ListItem',
					position: 1,
					name: copy.home,
					item: buildLocalizedUrl('/', data.locale)
				},
				{
					'@type': 'ListItem',
					position: 2,
					name: copy.expertise,
					item: buildLocalizedUrl('/solutions', data.locale)
				},
				{
					'@type': 'ListItem',
					position: 3,
					name: content.label,
					item: canonical
				}
			]
		}),
		schema('FAQPage', {
			name: content.metaTitle,
			description: content.metaDescription,
			url: canonical,
			mainEntity: content.faqs.slice(0, 3).map((faq) => ({
				'@type': 'Question',
				name: faq.question,
				acceptedAnswer: {
					'@type': 'Answer',
					text: faq.answer
				}
			}))
		})
	]}
/>

<header class="ce-hero ce-hub-hero">
	<div class="ce-shell ce-simple-hero">
		<p class="ce-eyebrow" style="view-transition-name: expertise-hub-document-analysis;">
			{content.label}
		</p>
		<h1>{content.title}</h1>
		<p class="ce-lead">{content.intro}</p>
		<p class="ce-positioning">{content.positioning}</p>
		<div class="ce-hero-actions">
			<a class="ce-button" href={`#${content.approach.id}`}>
				{content.explore}<span aria-hidden="true">↓</span>
			</a>
			<ContactLink class="ce-link" placement="document_analysis_hero">
				{content.contact}<span aria-hidden="true">↗</span>
			</ContactLink>
		</div>
	</div>
</header>

<section class="ce-section ce-integrations" id={content.approach.id}>
	<div class="ce-shell ce-heading-grid">
		<div>
			<p class="ce-eyebrow">{content.approach.label}</p>
			<h2>{content.approach.title}</h2>
		</div>
		<p>{content.approach.text}</p>
	</div>
</section>

<SolutionOptions
	title={content.autonomy.title}
	intro={content.autonomy.intro}
	whenLabel={content.autonomy.whenLabel}
	impactLabel={content.autonomy.impactLabel}
	options={content.autonomy.options}
/>

<section class="ce-section ce-control-journey" id={content.controlJourney.id}>
	<div class="ce-shell">
		<p class="ce-eyebrow ce-section-label">{content.controlJourney.label}</p>
		<h2 class="ce-control-journey-title">{content.controlJourney.title}</h2>
		<p class="ce-control-journey-intro">{content.controlJourney.intro}</p>
		<p class="ce-control-journey-example">{content.controlJourney.exampleLabel}</p>
		<ol class="ce-obligation-grid ce-journey-steps">
			{#each content.controlJourney.steps as step, index (step.title)}
				<li class="ce-obligation-card">
					<p class="ce-eyebrow">0{index + 1}</p>
					<h3>{step.title}</h3>
					<p>{step.text}</p>
					<p class="ce-step-example">{step.example}</p>
				</li>
			{/each}
		</ol>
	</div>
</section>

<section class="ce-section ce-journey" id={content.delivered.id}>
	<div class="ce-shell">
		<p class="ce-eyebrow ce-section-label">{content.delivered.label}</p>
		<h2 class="ce-control-journey-title">{content.delivered.title}</h2>
		<div class="ce-journey-grid">
			{#each content.delivered.items as item, index (item.title)}
				<article>
					<span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
					<p class="ce-eyebrow">{item.group}</p>
					<h3>{item.title}</h3>
					<p>{item.text}</p>
					<strong>{item.result}</strong>
					{#if item.href}
						<a class="ce-link ce-delivered-link" href={buildLocalizedPath(item.href, data.locale)}>
							{content.delivered.link}<span aria-hidden="true">↗</span>
						</a>
					{/if}
				</article>
			{/each}
		</div>
		<p class="ce-proof-note">{content.delivered.note}</p>
	</div>
</section>

<section class="ce-section ce-scope" id={content.start.id}>
	<div class="ce-shell">
		<p class="ce-eyebrow ce-section-label">{content.start.label}</p>
		<h2>{content.start.title}</h2>
		<p class="ce-control-journey-intro">{content.start.intro}</p>
		<div class="ce-scope-grid">
			{#each content.start.items as item, index (item.title)}
				<div>
					<span class="ce-index-number" aria-hidden="true">0{index + 1}</span>
					<h3>{item.title}</h3>
					<p>{item.text}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<section class="ce-section ce-faq">
	<div class="ce-shell ce-heading-grid">
		<h2 class="ce-eyebrow">{content.faqLabel}</h2>
		<div>
			{#each content.faqs.slice(0, 3) as faq (faq.question)}
				<article class="ce-faq-essential">
					<h3>{faq.question}</h3>
					<p>{faq.answer}</p>
				</article>
			{/each}
		</div>
	</div>
</section>

{#if family}
	<SolutionPractices title={family.practicesTitle} practices={family.practices} />
	<SolutionFamilyNav
		title={family.otherFamiliesTitle}
		locale={data.locale}
		current="ia-documents"
	/>
{/if}

<CircularContact {content} eventPlacement="document_analysis_contact" />
