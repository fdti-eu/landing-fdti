<script lang="ts">
	import type { Lang } from '#lib/data.ts';
	import { buildLocalizedPath } from '#lib/functions/seo.ts';
	import { expertiseIds, expertiseLabels, type ExpertiseId } from '#lib/expertises.ts';
	import { expertiseHref } from '#lib/expertise-pages.ts';

	interface Props {
		title: string;
		locale: Lang;
		current: ExpertiseId;
	}

	let { title, locale, current }: Props = $props();
	const others = $derived(expertiseIds.filter((id) => id !== current));
</script>

<nav
	class="editorial-section editorial-shell expertise-family-nav"
	aria-labelledby="expertise-others"
>
	<h2 id="expertise-others">{title}</h2>
	<ul>
		{#each others as id (id)}
			<li>
				<a href={buildLocalizedPath(expertiseHref(id, locale), locale)}>
					{expertiseLabels[locale][id]} <span aria-hidden="true">→</span>
				</a>
			</li>
		{/each}
	</ul>
</nav>

<style>
	.expertise-family-nav {
		padding-top: 4rem;
		padding-bottom: 4rem;
	}
	.expertise-family-nav h2 {
		font-size: 1.2rem;
		font-weight: 700;
		line-height: 1.3;
		letter-spacing: 0;
		margin-bottom: 1rem;
	}
	ul {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0 2rem;
	}
	a {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		padding: 1rem 0;
		border-bottom: 1px solid var(--color-line-cool);
		font-weight: 600;
		font-size: 0.95rem;
	}
	a:hover {
		text-decoration: underline;
		text-underline-offset: 4px;
	}
	a:focus-visible {
		outline: 2px solid var(--color-accent-text);
		outline-offset: 5px;
	}
	@media (max-width: 1000px) {
		ul {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
	@media (max-width: 640px) {
		ul {
			grid-template-columns: 1fr;
		}
	}
</style>
