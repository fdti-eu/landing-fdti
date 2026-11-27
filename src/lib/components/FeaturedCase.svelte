<script lang="ts">
	import CaseVisual from '#lib/components/CaseVisual.svelte';
	import { caseImage } from '#lib/case-studies.ts';
	import { buildLocalizedPath } from '#lib/functions/seo.ts';
	import type { Lang } from '#lib/data.ts';

	interface Props {
		label: string;
		locale: Lang;
		project: {
			id: string;
			slug: string;
			title: string;
			metrics: { label?: string | null; value?: string | null }[];
		};
	}

	let { label, locale, project }: Props = $props();
	const image = $derived(caseImage(project.id));
	const href = $derived(buildLocalizedPath(`/realisations/${project.slug}`, locale));
</script>

<!-- Strongest published proof of a page, with its indicators. -->
<section class="featured-case" aria-label={label}>
	<div class="featured-shell">
		<a class="featured-story" {href}>
			{#if image}<CaseVisual class="featured-visual" {image} loading="lazy" />{/if}
			<span>
				<span class="featured-label">{label}</span>
				<span class="featured-title">{project.title} <span aria-hidden="true">↗</span></span>
			</span>
		</a>
		<dl>
			{#each project.metrics as metric (metric)}
				<div>
					<dd>{metric.value}</dd>
					<dt>{metric.label}</dt>
				</div>
			{/each}
		</dl>
	</div>
</section>

<style>
	.featured-case {
		background: var(--color-surface-accent);
		border-bottom: 1px solid var(--color-line-warm);
		padding: 28px var(--design-gutter, 5vw);
	}
	.featured-shell {
		max-width: var(--design-width, 1200px);
		margin-inline: auto;
		display: grid;
		grid-template-columns: minmax(0, 1.1fr) minmax(0, 1.4fr);
		gap: 2.5rem;
		align-items: center;
	}
	.featured-story {
		display: grid;
		grid-template-columns: 132px minmax(0, 1fr);
		gap: 1.25rem;
		align-items: center;
		color: var(--color-dark-grey);
	}
	.featured-story :global(.featured-visual) {
		width: 132px;
		height: 96px;
	}
	.featured-label {
		display: block;
		font-size: 0.7rem;
		font-weight: 700;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--color-accent-text);
		margin-bottom: 0.4rem;
	}
	.featured-title {
		display: block;
		font-weight: 700;
		line-height: 1.35;
		text-decoration: underline;
		text-decoration-color: var(--color-accent-deep);
		text-underline-offset: 4px;
	}
	dl {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1.5rem;
		margin: 0;
	}
	dl > div {
		border-left: 2px solid var(--color-accent-deep);
		padding-left: 1rem;
	}
	dd {
		margin: 0;
		font-size: clamp(1.35rem, 2.2vw, 1.9rem);
		font-weight: 700;
		letter-spacing: -0.02em;
		line-height: 1.1;
		color: var(--color-dark-grey);
	}
	dt {
		margin-top: 0.35rem;
		font-size: 0.85rem;
		line-height: 1.35;
		color: var(--color-text-body);
	}
	@media (max-width: 900px) {
		.featured-shell {
			grid-template-columns: 1fr;
			gap: 1.5rem;
		}
		dl {
			grid-template-columns: 1fr;
			gap: 0.9rem;
		}
	}
</style>
