<script lang="ts">
	import type { PageData } from './$types';
	import { navigationCopy } from '#lib/navigation.ts';
	import { buildSectorCards } from '#lib/sectors.ts';
	import { buildLocalizedPath, buildLocalizedUrl } from '#lib/functions/seo.ts';
	import PageSeo from '#lib/components/PageSeo.svelte';
	let { data }: { data: PageData } = $props();
	const nav = $derived(navigationCopy[data.locale]);
	const heading = $derived(nav.sectors);
	const description = $derived(nav.sectorIntro);
	const sectors = $derived(buildSectorCards(data.locale, data.summaries));
</script>

<PageSeo
	title={`${heading} | FDTI`}
	{description}
	canonical={buildLocalizedUrl('/filieres', data.locale)}
	openGraph={false}
/>
<div class="editorial-page sectors-page">
	<header class="editorial-hero">
		<div class="editorial-shell">
			<h1>{heading}</h1>
			<p>{description}</p>
		</div>
	</header>
	<section class="editorial-section editorial-shell sectors-section">
		<ul class="sector-grid">
			{#each sectors as sector (sector.path)}
				<li>
					<a href={buildLocalizedPath(sector.path, data.locale)}>
						<h2>{sector.title}</h2>
						{#if sector.text}<p>{sector.text}</p>{/if}
					</a>
				</li>
			{/each}
		</ul>
	</section>
</div>

<style>
	.sectors-page :global(.editorial-hero) {
		padding-top: 56px;
		padding-bottom: 56px;
	}
	.sectors-page :global(.editorial-hero > div > p:last-child) {
		margin-top: 18px;
	}
	.sectors-section {
		padding-top: 48px;
		padding-bottom: 72px;
	}
	.sector-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1.5rem;
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.sector-grid a {
		position: relative;
		display: flex;
		flex-direction: column;
		height: 100%;
		padding: 1.5rem 1.75rem 1.6rem;
		background: var(--color-white);
		border: 1px solid var(--color-line-cool-soft);
		border-top: 3px solid var(--color-surface-deep);
		text-decoration: none;
		transition: border-color 0.2s;
	}
	.sector-grid a::after {
		content: '';
		position: absolute;
		width: 13px;
		height: 13px;
		top: 1.65rem;
		right: 1.75rem;
		border-top: 1px solid currentColor;
		border-right: 1px solid currentColor;
	}
	.sector-grid h2 {
		font-size: clamp(1.3rem, 2vw, 1.55rem);
		font-weight: 700;
		line-height: 1.25;
		letter-spacing: -0.02em;
		padding-right: 1.75rem;
		margin: 0 0 0.7rem;
	}
	.sector-grid p {
		font-size: 0.95rem;
		line-height: 1.65;
		color: var(--color-text-slate);
		margin: 0;
	}
	.sector-grid a:hover,
	.sector-grid a:focus-visible {
		border-color: var(--color-surface-deep);
	}
	.sector-grid a:hover h2,
	.sector-grid a:focus-visible h2 {
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}
	@media (max-width: 1000px) {
		.sector-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
	@media (max-width: 640px) {
		.sector-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
