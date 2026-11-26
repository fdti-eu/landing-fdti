import enLocale from '#locales/en.json';
import frLocale from '#locales/fr.json';
import esLocale from '#locales/es.json';
import deLocale from '#locales/de.json';
import itLocale from '#locales/it.json';
import enDocumentAnalysis from '#locales/document-analysis/en.json';
import frDocumentAnalysis from '#locales/document-analysis/fr.json';
import esDocumentAnalysis from '#locales/document-analysis/es.json';
import deDocumentAnalysis from '#locales/document-analysis/de.json';
import itDocumentAnalysis from '#locales/document-analysis/it.json';
import enSectors from '#locales/sectors/en.json';
import frSectors from '#locales/sectors/fr.json';
import esSectors from '#locales/sectors/es.json';
import deSectors from '#locales/sectors/de.json';
import itSectors from '#locales/sectors/it.json';
import type { Lang, LocaleData } from '#lib/data.ts';
import { buildLocalizedUrl } from '#lib/functions/seo.ts';
import { navigationCopy } from '#lib/navigation.ts';
import { expertiseHub, expertiseIds, expertiseLabels, expertisePath } from '#lib/expertises.ts';
import { expertiseHref, expertisePages } from '#lib/expertise-pages.ts';
import { isSectorId, sectorLabels, sectorPath } from '#lib/sectors.ts';

const htmlEntities: Record<string, string> = {
	amp: '&',
	apos: "'",
	quot: '"',
	lt: '<',
	gt: '>',
	nbsp: ' ',
	ndash: '–',
	rdquo: '”',
	lsquo: '‘',
	rsquo: '’',
	deg: '°',
	aacute: 'á',
	agrave: 'à',
	ccedil: 'ç',
	eacute: 'é',
	ecirc: 'ê',
	egrave: 'è',
	iacute: 'í',
	oacute: 'ó',
	ocirc: 'ô',
	ograve: 'ò',
	uacute: 'ú',
	ugrave: 'ù'
};

function decodeHtmlEntities(content: string): string {
	return content.replace(/&(#(?:x[\da-f]+|\d+)|[a-z][a-z\d]+);/gi, (entity, code: string) => {
		if (code.startsWith('#x')) return String.fromCodePoint(Number.parseInt(code.slice(2), 16));
		if (code.startsWith('#')) return String.fromCodePoint(Number.parseInt(code.slice(1), 10));
		return htmlEntities[code.toLowerCase()] ?? entity;
	});
}

function stripHtml(content?: string): string {
	if (!content) return '';
	return decodeHtmlEntities(content.replace(/<[^>]*>/g, ' '))
		.replace(/\s+/g, ' ')
		.trim();
}

function formatSection(title: string, content?: string): string {
	const cleanContent = stripHtml(content);
	if (!cleanContent) return '';
	return `\n## ${title}\n${cleanContent}\n`;
}

function buildLanguageSection(locale: Lang, data: LocaleData): string {
	const home = data.GetHomePageContent;
	let output = `\n# ${locale.toUpperCase()}\n`;
	if (home) {
		const meta = home.meta_tags?.page_tags?.[0];
		const seoTitle = meta?.title || home.hero_section?.title || 'FDTI';
		const seoDescription = meta?.description || stripHtml(home.hero_section?.description);

		output += `\n# ${seoTitle}\n\n`;
		if (seoDescription) output += `${seoDescription}\n`;

		output += '\n# OVERVIEW\n';
		output += formatSection(home.hero_section?.title || 'Hero', home.hero_section?.description);

		if (home.fdti_section) {
			output += `\n## ${home.fdti_section.title || 'Approach'}\n`;
			if (home.fdti_section.subtitle) output += `- ${home.fdti_section.subtitle}\n`;
			const transformation = stripHtml(home.fdti_section.content_1);
			const adoption = stripHtml(home.fdti_section.content_2);
			if (transformation) output += `- ${transformation}\n`;
			if (adoption) output += `- ${adoption}\n`;
		}

		if (home.technology_content?.technology_category_list) {
			output += '\n# EXPERTISE & TECHNOLOGIES\n';
			home.technology_content.technology_category_list.forEach((cat) => {
				output += `\n### ${cat.title}\n${cat.description || ''}\n`;
				if (cat.technology_list) {
					const techs = cat.technology_list.map((t) => t.name).join(', ');
					output += `Tools: ${techs}\n`;
				}
			});
		}

		if (home.trust_content?.company_list) {
			const clients = home.trust_content.company_list.map((c) => c.name).join(', ');
			output += `\n# TRUSTED BY\n${clients}\n`;
		}

		if (home.CII) {
			output += `\n# CERTIFICATION\n${stripHtml(home.CII.description)}\n`;
		}
	}

	const useCases = data.GetUseCasesContent;
	if (useCases?.use_case_list) {
		output += '\n# USE CASES & SUCCESS STORIES\n';
		output += useCases.use_case_list
			.map((uc) => {
				let ucText = `\n## ${uc.title} (${uc.category})\n`;
				const context = [uc.location, uc.date].filter(Boolean).join(' | ');
				if (context) ucText += `Context: ${context}\n`;
				ucText += `Challenge: ${uc.challenge}\n`;
				ucText += `Approach: ${uc.approach}\n`;

				if (uc.impact) ucText += `Impact: ${uc.impact}\n`;

				if (uc.metrics) {
					ucText += `Key Metrics: ${uc.metrics.map((m) => `${m.label}: ${m.value}${'note' in m ? ` (${m.note})` : ''}`).join(', ')}\n`;
				}
				if (uc.tags) {
					ucText += `Stack: ${uc.tags.join(', ')}\n`;
				}
				if (uc.details) {
					ucText += `Details:\n${uc.details.map((d) => (typeof d === 'string' ? `- ${d}` : `- ${d.title} (${d.actor}): ${d.text}`)).join('\n')}\n`;
				}
				return ucText;
			})
			.join('\n');
	}

	const sectors = data.Sectors;
	output += `\n# ${navigationCopy[locale].sectors}\n${buildLocalizedUrl('/filieres', locale)}\n${sectors.hub.intro}\n`;
	for (const sector of sectors.pages) {
		if (!isSectorId(sector.id)) continue;
		output += `\n## ${sectorLabels[locale][sector.id]}\n${buildLocalizedUrl(sectorPath(sector.id), locale)}\n${sector.title}\n${sector.description}\n${sector.audience}\n`;
		for (const section of sector.sections) {
			output += `\n### ${section.title}\n${section.situation}\n${section.actions.map((item) => `- ${item}`).join('\n')}\n${section.result}\n`;
		}
	}

	const hub = expertiseHub[locale];
	output += `\n# ${hub.label}\n${buildLocalizedUrl('/expertises', locale)}\n${hub.intro}\n`;
	const pages = expertisePages[locale];
	for (const id of expertiseIds) {
		const card = hub.cards[id];
		output += `\n## ${expertiseLabels[locale][id]}\n${buildLocalizedUrl(expertiseHref(id, locale), locale)}\n${card.need}\n`;
		const page = pages?.pages[id];
		if (!pages || !page) {
			output += card.deliverables.map((item) => `- ${item}`).join('\n') + '\n';
			continue;
		}
		output += `${page.lead}\n`;
		for (const situation of page.situations) {
			output += `\n### ${situation.title}\n${situation.text}\n`;
		}
		output += `\n### ${pages.optionsTitle}\n${page.optionsIntro}\n`;
		for (const option of page.options) {
			output += `- ${option.title}. ${pages.whenLabel} : ${option.when} ${pages.impactLabel} : ${option.impact}\n`;
		}
		for (const item of [...(page.examples?.items ?? []), ...(page.method?.steps ?? [])]) {
			output += `\n### ${item.title}\n${item.text}\n`;
		}
		if (page.method) output += `\n${page.method.note}\n`;
		output += `\n### ${pages.deliverablesTitle}\n${page.deliverables.map((item) => `- ${item}`).join('\n')}\n`;
		if (page.guides) {
			for (const guide of data.DocumentAnalysis.guides) {
				output += formatSection(guide.title, guide.summary);
				output += `\n${buildLocalizedUrl(`${expertisePath(id)}/${guide.slug}`, locale)}\n`;
			}
		}
	}
	if (pages) {
		output += `\n## ${pages.practicesTitle}\n`;
		for (const practice of pages.practices) {
			output += `- ${practice.title} : ${practice.text}\n`;
		}
	}

	if (home?.contact_section) {
		output += `\n# CONTACT\nEmail: ${home.contact_section.mail}\nCallback requests: use any contact call-to-action on the website; only an email address or phone number is required.\nAddress: ${home.contact_section.address}\n`;
	}

	return output;
}

export function buildLlmsText() {
	const frData = { ...frLocale, DocumentAnalysis: frDocumentAnalysis, Sectors: frSectors };
	const enData = { ...enLocale, DocumentAnalysis: enDocumentAnalysis, Sectors: enSectors };
	const esData = { ...esLocale, DocumentAnalysis: esDocumentAnalysis, Sectors: esSectors };
	const deData = { ...deLocale, DocumentAnalysis: deDocumentAnalysis, Sectors: deSectors };
	const itData = { ...itLocale, DocumentAnalysis: itDocumentAnalysis, Sectors: itSectors };

	return [
		'# FDTI llms.txt',
		'Content generated from the public locale JSON files used by fdti.eu.',
		buildLanguageSection('fr', frData),
		buildLanguageSection('en', enData),
		buildLanguageSection('es', esData),
		buildLanguageSection('de', deData),
		buildLanguageSection('it', itData)
	].join('\n');
}
