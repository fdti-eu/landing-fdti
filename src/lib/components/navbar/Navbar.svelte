<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import type { PathnameWithSearchOrHash } from '$app/types';
	import { locale } from '#lib/i18n/index.ts';
	import { afterNavigate } from '$app/navigation';
	import Hamburger from './Hamburger.svelte';
	import LocaleToggle from './LocaleToggle.svelte';
	import { isSupportedLocale, type Lang } from '#lib/data.ts';
	import { buildLocalizedPath } from '#lib/functions/seo.ts';
	import { navigationCopy, sectorCopy } from '#lib/navigation.ts';
	import { expertiseHub, expertiseIds, expertiseLabels } from '#lib/expertises.ts';
	import { expertiseHref } from '#lib/expertise-pages.ts';
	import { sectorIds, sectorLabels, sectorPath } from '#lib/sectors.ts';

	let isNavbarOpen = $state(false);
	let menuButton = $state<HTMLButtonElement>();
	type NavLink = {
		href: string;
		label: string;
		active: boolean;
		cta?: boolean;
		children?: { href: string; label: string }[];
	};
	const menuLabels: Record<Lang, string> = {
		fr: 'Menu de navigation',
		en: 'Navigation menu',
		es: 'Menú de navegación',
		de: 'Navigationsmenü',
		it: 'Menu di navigazione'
	};
	const currentLocale = $derived(isSupportedLocale($locale) ? $locale : 'fr');
	const navigation = $derived(navigationCopy[currentLocale]);
	const isPathActive = (path: string, pathname: string, locale: Lang, exact = false) => {
		const canonicalPath = buildLocalizedPath(path, locale);
		const activePaths =
			locale === 'fr'
				? [canonicalPath, `/fr${canonicalPath === '/' ? '' : canonicalPath}`]
				: [canonicalPath];

		return activePaths.some((activePath) =>
			exact
				? pathname === activePath
				: pathname === activePath || pathname.startsWith(`${activePath}/`)
		);
	};
	const links: NavLink[] = $derived([
		{
			href: buildLocalizedPath('/', currentLocale),
			label: sectorCopy[currentLocale].home,
			active: isPathActive('/', page.url.pathname, currentLocale, true)
		},
		{
			href: buildLocalizedPath('/expertises', currentLocale),
			label: expertiseHub[currentLocale].label,
			active: isPathActive('/expertises', page.url.pathname, currentLocale),
			children: [
				{
					href: buildLocalizedPath('/expertises', currentLocale),
					label: expertiseHub[currentLocale].all
				},
				...expertiseIds.map((id) => ({
					href: buildLocalizedPath(expertiseHref(id, currentLocale), currentLocale),
					label: expertiseLabels[currentLocale][id]
				}))
			]
		},
		{
			href: buildLocalizedPath('/filieres', currentLocale),
			label: navigation.sectors,
			active: isPathActive('/filieres', page.url.pathname, currentLocale),
			children: [
				{
					href: buildLocalizedPath('/filieres', currentLocale),
					label: sectorCopy[currentLocale].all
				},
				...sectorIds.map((id) => ({
					href: buildLocalizedPath(sectorPath(id), currentLocale),
					label: sectorLabels[currentLocale][id]
				}))
			]
		},
		{
			href: buildLocalizedPath('/realisations', currentLocale),
			label: navigation.work,
			active: isPathActive('/realisations', page.url.pathname, currentLocale)
		},
		{
			href: page.url.pathname.startsWith('/newsletter/')
				? `${buildLocalizedPath('/', currentLocale)}#contact`
				: '#contact',
			label: navigation.contact,
			active: false,
			cta: true
		}
	]);
	function closeOnEscape(event: KeyboardEvent) {
		if (event.key === 'Escape' && isNavbarOpen) {
			isNavbarOpen = false;
			menuButton?.focus();
		}
	}

	afterNavigate(({ shallow, type }) => {
		if (shallow && type === 'goto') return;

		isNavbarOpen = false;
	});
</script>

<svelte:window onkeydown={closeOnEscape} />

<nav class="fdti-nav" style="view-transition-name: navbar;">
	<div class="nav-shell">
		<a href={buildLocalizedPath('/', currentLocale)} class="nav-brand">
			<figure>
				<img src="/images/fdti_vector_54px.svg" alt="" height="48px" width="48px" />
			</figure>
			<div class="wordmark"><b>FDTI</b><small>From Data To Insight</small></div>
		</a>
		<ul id="fdti-navigation" class="nav-links" class:open={isNavbarOpen}>
			{#each links as link (link.href)}<li class:has-submenu={link.children?.length}>
					<a
						href={link.href.startsWith('#')
							? `#${link.href.slice(1)}`
							: resolve(link.href.slice(1) as PathnameWithSearchOrHash)}
						class:active={link.active}
						class:nav-contact={link.cta}
						data-umami-event={link.cta ? 'contact_open' : undefined}
						data-umami-event-placement={link.cta ? 'navigation' : undefined}
						aria-current={link.active ? 'page' : undefined}
						onclick={() => (isNavbarOpen = false)}
					>
						{link.label}
					</a>
					{#if link.children?.length}
						<ul class="nav-submenu">
							{#each link.children as child, childIndex (child.href)}
								<li class:nav-overview={childIndex === 0}>
									<a
										href={resolve(child.href.slice(1) as PathnameWithSearchOrHash)}
										onclick={() => (isNavbarOpen = false)}
									>
										{child.label}
									</a>
								</li>
							{/each}
						</ul>
					{/if}
				</li>{/each}
		</ul>
		<LocaleToggle class="nav-locale" />
		<button
			bind:this={menuButton}
			class="nav-menu-button"
			onclick={() => (isNavbarOpen = !isNavbarOpen)}
			aria-label={menuLabels[currentLocale]}
			aria-expanded={isNavbarOpen}
			aria-controls="fdti-navigation"
		>
			<Hamburger isOpen={isNavbarOpen} />
		</button>
	</div>
</nav>

<style>
	.nav-brand figure {
		border: 0;
		width: auto;
		height: auto;
	}
	.nav-brand img {
		width: 33px;
		height: 38px;
	}
	.wordmark {
		display: grid;
		gap: 3px;
		color: var(--color-paper);
	}
	.wordmark b {
		font-size: 25px;
		line-height: 1;
		letter-spacing: 0.065em;
	}
	.wordmark small {
		font-size: 11px;
		line-height: 1;
		letter-spacing: 0.035em;
		color: var(--color-text-on-dark-muted);
	}
</style>
