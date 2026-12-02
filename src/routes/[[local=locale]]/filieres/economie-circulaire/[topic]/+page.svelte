<script lang="ts">
	import PageSeo from '#lib/components/PageSeo.svelte';
	import CircularContact from '#lib/components/CircularContact.svelte';
	import { schema } from '#lib/components/json-ld/json-ld.ts';
	import { buildLocalizedPath, buildLocalizedUrl } from '#lib/functions/seo.ts';
	import type { PageData } from './$types';
	import type { Lang } from '#lib/data.ts';
	import { afterNavigate } from '$app/navigation';
	import { onDestroy } from 'svelte';
	import { navigationCopy } from '#lib/navigation.ts';
	import { expertiseOffers, offerPaths } from '#lib/expertise-offers.ts';
	import { batteryRegulation } from '#lib/battery-regulation.ts';

	let { data }: { data: PageData } = $props();
	const { content, dossier } = $derived(data);
	const root = $derived(buildLocalizedPath('/filieres/economie-circulaire', data.locale));
	const canonical = $derived(
		buildLocalizedUrl(`/filieres/economie-circulaire/${dossier.slug}`, data.locale)
	);
	const dossierIndex = $derived(content.dossiers.findIndex((item) => item.slug === dossier.slug));
	const batteryGuide = $derived(dossierIndex === 1 ? batteryRegulation[data.locale] : undefined);
	const title = $derived(batteryGuide?.metaTitle ?? `${dossier.label} | FDTI`);
	const description = $derived(batteryGuide?.metaDescription ?? dossier.summary);
	const heroLabel = $derived(batteryGuide?.hero.label ?? dossier.label);
	const heroTitle = $derived(batteryGuide?.hero.title ?? dossier.title);
	const heroDescription = $derived(batteryGuide?.hero.description ?? dossier.description);
	const heroTerms = $derived(batteryGuide?.hero.terms ?? dossier.terms);
	const tocItems = $derived([
		...(batteryGuide
			? [
					{ id: batteryGuide.producerSection.id, navLabel: batteryGuide.producerSection.navLabel },
					{
						id: batteryGuide.obligationsSection.id,
						navLabel: batteryGuide.obligationsSection.navLabel
					},
					{ id: batteryGuide.recyclerSection.id, navLabel: batteryGuide.recyclerSection.navLabel }
				]
			: []),
		...dossier.sections.map((section) => ({ id: section.id, navLabel: section.navLabel }))
	]);
	const moduleIndexOffset = $derived(batteryGuide ? 3 : 0);
	const formatIndex = (index: number) => String(index + 1).padStart(2, '0');
	const dossierTransitionPrefix = $derived(`expertise-circular-dossier-${dossierIndex}`);
	const homeLabels: Record<Lang, string> = {
		fr: 'Accueil',
		en: 'Home',
		es: 'Inicio',
		de: 'Startseite',
		it: 'Pagina iniziale'
	};
	const imageAlts: Record<Lang, string> = {
		fr: 'FDTI - IA, code et données',
		en: 'FDTI - AI, code and data',
		es: 'FDTI - IA, código y datos',
		de: 'FDTI - KI, Code und Daten',
		it: 'FDTI - IA, codice e dati'
	};
	let activeSection = $state('');
	let scrollFrame = 0;
	function updateSection() {
		cancelAnimationFrame(scrollFrame);
		scrollFrame = requestAnimationFrame(() => {
			const threshold =
				(document.querySelector('.ce-topic-nav')?.getBoundingClientRect().bottom ?? 160) + 40;
			activeSection = tocItems[0]?.id ?? '';
			for (const section of tocItems) {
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
	{title}
	{description}
	{canonical}
	imageAlt={imageAlts[data.locale]}
	structuredData={[
		schema('BreadcrumbList', {
			name: title,
			description,
			url: canonical,
			itemListElement: [
				{
					'@type': 'ListItem',
					position: 1,
					name: homeLabels[data.locale],
					item: buildLocalizedUrl('/', data.locale)
				},
				{
					'@type': 'ListItem',
					position: 2,
					name: content.label,
					item: buildLocalizedUrl('/filieres/economie-circulaire', data.locale)
				},
				{
					'@type': 'ListItem',
					position: 3,
					name: dossier.label,
					item: canonical
				}
			]
		})
	]}
/>

<header class="ce-hero ce-detail-hero">
	<div class="ce-shell">
		<a class="ce-back" href={root}><span aria-hidden="true">←</span> {content.back}</a>
		{#if dossierIndex === 2}
			<p class="ce-eyebrow">{navigationCopy[data.locale].resources}</p>
		{/if}
		<p class="ce-eyebrow" style={`view-transition-name: ${dossierTransitionPrefix}-label;`}>
			{heroLabel}
		</p>
		<h1 style={`view-transition-name: ${dossierTransitionPrefix}-title;`}>{heroTitle}</h1>
		<p class="ce-lead">{heroDescription}</p>
		<ul class="ce-terms">
			{#each heroTerms as term, termIndex (termIndex)}<li>{term}</li>{/each}
		</ul>
	</div>
</header>

<div class="ce-section ce-detail-body">
	<div class="ce-shell ce-detail-layout">
		<aside class="ce-toc" id="sommaire">
			<nav aria-label={content.contents}>
				<p class="ce-eyebrow">{content.contents}</p>
				<ol>
					{#each tocItems as section, index (section.id)}
						<li>
							<a
								href={`#${section.id}`}
								aria-current={activeSection === section.id ? 'location' : undefined}
							>
								<span>{formatIndex(index)}</span>{section.navLabel}
							</a>
						</li>
					{/each}
				</ol>
			</nav>
			<a
				class="ce-link"
				href="#contact"
				data-umami-event="contact_open"
				data-umami-event-placement="circular_topic_toc"
			>
				{content.contact}<span aria-hidden="true">↗</span>
			</a>
		</aside>
		<div class="ce-detail-content">
			{#if batteryGuide}
				{@const regulationUrl = `https://eur-lex.europa.eu/legal-content/${data.locale.toUpperCase()}/TXT/HTML/?uri=CELEX:02023R1542-20260813`}
				<section class="ce-feature ce-regulation-first" id={batteryGuide.producerSection.id}>
					<p class="ce-feature-index" aria-hidden="true">01</p>
					<h2>{batteryGuide.producerSection.title}</h2>
					<p class="ce-situation">{batteryGuide.producerSection.situation}</p>
					<div class="ce-role-grid">
						{#each batteryGuide.producerSection.cards as card (card.actor)}
							<article class="ce-role-card">
								<p class="ce-eyebrow">{card.role}</p>
								<h3>{card.actor}</h3>
								<p>{card.obligations}</p>
							</article>
						{/each}
					</div>
					<div class="ce-rule">
						<h3>{content.ruleLabel}</h3>
						<p>
							{batteryGuide.producerSection.rule}
							<a rel="external" href={`${regulationUrl}#art_56`}>EUR-Lex · Art. 56</a>
						</p>
					</div>
					<div class="ce-result">
						<h3>{content.resultLabel}</h3>
						<p>{batteryGuide.producerSection.result}</p>
					</div>
					<a class="ce-return-to-contents" href="#sommaire">
						{content.backToContents}<span aria-hidden="true">↑</span>
					</a>
				</section>

				<section class="ce-feature" id={batteryGuide.obligationsSection.id}>
					<p class="ce-feature-index" aria-hidden="true">02</p>
					<h2>{batteryGuide.obligationsSection.title}</h2>
					<p class="ce-situation">{batteryGuide.obligationsSection.situation}</p>
					<div class="ce-obligation-grid">
						{#each batteryGuide.obligationsSection.items as item (item.name)}
							<article class="ce-obligation-card">
								<p class="ce-eyebrow">
									<a rel="external" href={`${regulationUrl}#art_${item.articleNumber}`}>
										{item.article}
									</a>
								</p>
								<h3>{item.name}</h3>
								<dl class="ce-obligation-meta">
									<div>
										<dt>{batteryGuide.obligationsSection.columns.scope}</dt>
										<dd>{item.scope}</dd>
									</div>
									<div>
										<dt>{batteryGuide.obligationsSection.columns.timeline}</dt>
										<dd>{item.timeline}</dd>
									</div>
									<div>
										<dt>{batteryGuide.obligationsSection.columns.data}</dt>
										<dd>{item.dataNeeds}</dd>
									</div>
								</dl>
							</article>
						{/each}
					</div>
					<div class="ce-rule">
						<h3>{content.ruleLabel}</h3>
						<p>{batteryGuide.obligationsSection.rule}</p>
					</div>
					<div class="ce-result">
						<h3>{content.resultLabel}</h3>
						<p>{batteryGuide.obligationsSection.result}</p>
					</div>
					<a class="ce-return-to-contents" href="#sommaire">
						{content.backToContents}<span aria-hidden="true">↑</span>
					</a>
				</section>

				<section class="ce-feature" id={batteryGuide.recyclerSection.id}>
					<p class="ce-feature-index" aria-hidden="true">03</p>
					<h2>{batteryGuide.recyclerSection.title}</h2>
					<p class="ce-situation">{batteryGuide.recyclerSection.situation}</p>
					<div class="ce-feature-grid">
						<div>
							<h3 class="ce-small-heading">{content.actionLabel}</h3>
							<ol class="ce-actions-list">
								{#each batteryGuide.recyclerSection.actions as action, actionIndex (actionIndex)}<li>
										{action}
									</li>{/each}
							</ol>
						</div>
						<aside class="ce-data-card">
							<h3 class="ce-small-heading">{content.dataLabel}</h3>
							<ul>
								{#each batteryGuide.recyclerSection.data as item, itemIndex (itemIndex)}<li>
										{item}
									</li>{/each}
							</ul>
						</aside>
					</div>
					<div class="ce-rule">
						<h3>{content.ruleLabel}</h3>
						<p>
							{batteryGuide.recyclerSection.rule}
							<a rel="external" href={`${regulationUrl}#art_8`}>EUR-Lex · Art. 8</a>
						</p>
					</div>
					<div class="ce-result">
						<h3>{content.resultLabel}</h3>
						<p>{batteryGuide.recyclerSection.result}</p>
					</div>
					<div class="ce-battery-proofs">
						<h3>{batteryGuide.recyclerSection.vehicles.title}</h3>
						<p>
							{batteryGuide.recyclerSection.vehicles.battery}
							<a rel="external" href={`${regulationUrl}#art_3`}>2023/1542 · Art. 3</a>
							· <a rel="external" href={`${regulationUrl}#art_77`}>Art. 77</a>
						</p>
						<p>
							{batteryGuide.recyclerSection.vehicles.treatment}
							<a
								rel="external"
								href={`https://eur-lex.europa.eu/legal-content/${data.locale.toUpperCase()}/TXT/HTML/?uri=OJ:L_202601738#art_2`}
							>
								2026/1738 · Art. 2
							</a>
							·
							<a
								rel="external"
								href={`https://eur-lex.europa.eu/legal-content/${data.locale.toUpperCase()}/TXT/HTML/?uri=OJ:L_202601738#art_28`}
							>
								Art. 28
							</a>
						</p>
					</div>
					<div class="ce-battery-proofs">
						<p class="ce-eyebrow">{batteryGuide.recyclerSection.proofsLabel}</p>
						<div class="ce-related-grid">
							{#each batteryGuide.recyclerSection.proofs as proof (proof.path)}
								<a href={buildLocalizedPath(proof.path, data.locale)}>
									<span class="ce-eyebrow">{proof.label}</span>
									<h3>{proof.title}</h3>
									<p>{proof.text}</p>
									<span class="ce-link">{proof.cta}<span aria-hidden="true">↗</span></span>
								</a>
							{/each}
						</div>
					</div>
					<details class="ce-sources">
						<summary>{batteryGuide.recyclerSection.sourcesTitle}</summary>
						<ul class="ce-sources-list">
							{#each batteryGuide.recyclerSection.sources as source (source.url)}
								<li>
									<a href={source.url} rel="noopener noreferrer external" target="_blank">
										{source.label} ↗
									</a>
									<p>{source.note}</p>
								</li>
							{/each}
						</ul>
						<p class="ce-sources-note">{batteryGuide.recyclerSection.sourcesNote}</p>
					</details>
					<a class="ce-return-to-contents" href="#sommaire">
						{content.backToContents}<span aria-hidden="true">↑</span>
					</a>
				</section>

				<div class="ce-modules-divider">
					<p class="ce-eyebrow">{batteryGuide.modulesHeading.eyebrow}</p>
					<h2>{batteryGuide.modulesHeading.title}</h2>
				</div>
			{/if}
			<p class="ce-context">{dossier.context}</p>
			{#each dossier.sections as section, index (section.id)}
				<section class="ce-feature" id={section.id}>
					<p class="ce-feature-index" aria-hidden="true">
						{formatIndex(index + moduleIndexOffset)}
					</p>
					<h2>{section.title}</h2>
					<p class="ce-situation">{section.situation}</p>
					<div class="ce-feature-grid">
						<div>
							<h3 class="ce-small-heading">{content.actionLabel}</h3>
							<ol class="ce-actions-list">
								{#each section.actions as action, actionIndex (actionIndex)}<li>{action}</li>{/each}
							</ol>
						</div>
						<aside class="ce-data-card">
							<h3 class="ce-small-heading">{content.dataLabel}</h3>
							<ul>
								{#each section.data as item, itemIndex (itemIndex)}<li>{item}</li>{/each}
							</ul>
						</aside>
					</div>
					<div class="ce-rule">
						<h3>{content.ruleLabel}</h3>
						<p>{section.rule}</p>
					</div>
					<div class="ce-result">
						<h3>{content.resultLabel}</h3>
						<p>{section.result}</p>
					</div>
					<a class="ce-return-to-contents" href="#sommaire">
						{content.backToContents}<span aria-hidden="true">↑</span>
					</a>
				</section>
			{/each}
		</div>
	</div>
</div>

<section class="ce-section ce-related">
	<div class="ce-shell">
		<h2>{navigationCopy[data.locale].sectors}</h2>
		<div class="ce-related-grid">
			{#each content.dossiers
				.slice(0, 2)
				.filter((item) => item.slug !== dossier.slug) as item (item.slug)}
				<a href={buildLocalizedPath(`/filieres/economie-circulaire/${item.slug}`, data.locale)}>
					<span class="ce-eyebrow">{item.label}</span>
					<h3>{item.title}</h3>
					<p>{item.summary}</p>
					<span class="ce-link">{content.detailLink}<span aria-hidden="true">↗</span></span>
				</a>
			{/each}
			<a href={buildLocalizedPath(offerPaths.packaging, data.locale)}>
				<span class="ce-eyebrow">{navigationCopy[data.locale].packaging}</span>
				<h3>{expertiseOffers[data.locale].packaging.title}</h3>
				<p>{expertiseOffers[data.locale].packaging.description}</p>
				<span class="ce-link">{content.detailLink}<span aria-hidden="true">↗</span></span>
			</a>
		</div>
	</div>
</section>
{#if dossierIndex !== 2}
	<section class="ce-section ce-related">
		<div class="ce-shell">
			<h2>{navigationCopy[data.locale].resources}</h2>
			<p>{navigationCopy[data.locale].resourceIntro}</p>
			<a
				class="ce-link"
				href={buildLocalizedPath(
					`/filieres/economie-circulaire/${content.dossiers[2].slug}`,
					data.locale
				)}
			>
				{content.dossiers[2].label} ↗
			</a>
		</div>
	</section>
{/if}
<CircularContact {content} />
