import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = process.cwd();
const frPath = 'src/locales/fr.json';
const enPath = 'src/locales/en.json';
const esPath = 'src/locales/es.json';
const dePath = 'src/locales/de.json';
const itPath = 'src/locales/it.json';
const documentFrPath = 'src/locales/document-analysis/fr.json';
const documentEnPath = 'src/locales/document-analysis/en.json';
const documentEsPath = 'src/locales/document-analysis/es.json';
const documentDePath = 'src/locales/document-analysis/de.json';
const documentItPath = 'src/locales/document-analysis/it.json';
const sectorsFrPath = 'src/locales/sectors/fr.json';
const sectorsEnPath = 'src/locales/sectors/en.json';
const sectorsEsPath = 'src/locales/sectors/es.json';
const sectorsDePath = 'src/locales/sectors/de.json';
const sectorsItPath = 'src/locales/sectors/it.json';
const localePaths = [
	frPath,
	enPath,
	esPath,
	dePath,
	itPath,
	documentFrPath,
	documentEnPath,
	documentEsPath,
	documentDePath,
	documentItPath,
	sectorsFrPath,
	sectorsEnPath,
	sectorsEsPath,
	sectorsDePath,
	sectorsItPath
];

const errors = [];
const staleEnglishPhrases = [
	'Data platforms, business apps and AI you can deploy fast',
	'Business solutions augmented with data',
	'FDTI | From Data To Insights',
	'Book a call',
	'Requests/year',
	'Time saved'
];

function readJson(path) {
	try {
		return JSON.parse(readFileSync(resolve(root, path), 'utf8'));
	} catch (error) {
		errors.push(`${path}: invalid JSON (${error.message})`);
		return null;
	}
}

function compareStructure(frValue, localeValue, localePath, path = '$') {
	const frType = valueType(frValue);
	const localeType = valueType(localeValue);

	if (frType !== localeType) {
		errors.push(
			`${localePath} ${path}: type mismatch against ${frPath} (${frType} expected, got ${localeType})`
		);
		return;
	}

	if (frType === 'array') {
		if (frValue.length !== localeValue.length) {
			errors.push(
				`${localePath} ${path}: array length mismatch against ${frPath} (fr=${frValue.length}, locale=${localeValue.length})`
			);
		}

		for (let index = 0; index < Math.min(frValue.length, localeValue.length); index += 1) {
			compareStructure(frValue[index], localeValue[index], localePath, `${path}[${index}]`);
		}

		return;
	}

	if (frType === 'object') {
		const frKeys = Object.keys(frValue).sort();
		const localeKeys = Object.keys(localeValue).sort();
		const allKeys = new Set([...frKeys, ...localeKeys]);

		for (const key of allKeys) {
			const nextPath = `${path}.${key}`;

			if (!(key in frValue)) {
				errors.push(`${localePath} ${nextPath}: extra key not present in ${frPath}`);
				continue;
			}

			if (!(key in localeValue)) {
				errors.push(`${localePath} ${nextPath}: missing key required by ${frPath}`);
				continue;
			}

			compareStructure(frValue[key], localeValue[key], localePath, nextPath);
		}
	}
}

function valueType(value) {
	if (Array.isArray(value)) return 'array';
	if (value === null) return 'null';
	return typeof value;
}

function isObject(value) {
	return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function walkStrings(value, callback, path = '$') {
	if (typeof value === 'string') {
		callback(value, path);
		return;
	}

	if (Array.isArray(value)) {
		value.forEach((item, index) => walkStrings(item, callback, `${path}[${index}]`));
		return;
	}

	if (isObject(value)) {
		for (const [key, item] of Object.entries(value)) {
			walkStrings(item, callback, `${path}.${key}`);
		}
	}
}

function checkEnglishText(enData, localePath = enPath) {
	const allowedFrenchTextPaths = new Set([
		'$.GetHomePageContent.trust_content.company_list[6].name'
	]);
	const forbiddenPatterns = [
		/[éèêàùçÉÀÇœ]/,
		/\b(Flexibilité|Téléchargez|Contactez|Diagnostiquer|Plateforme|Tracabilité|Tableaux|Système)\b/i,
		/\b(votre|nous|avec|pour|données|métier|processus|équipe|équipes)\b/i
	];
	walkStrings(enData, (text, path) => {
		const textWithoutFrenchBrands = text.replaceAll('Trackdéchets', '');
		if (
			!allowedFrenchTextPaths.has(path) &&
			forbiddenPatterns.some((pattern) => pattern.test(textWithoutFrenchBrands))
		) {
			errors.push(
				`${localePath} ${path}: possible French text in English locale (${truncate(text)})`
			);
		}

		for (const phrase of staleEnglishPhrases) {
			if (text.includes(phrase)) {
				errors.push(`${localePath} ${path}: stale English phrase still present (${phrase})`);
			}
		}
	});
}

function checkSpanishText(esData) {
	walkStrings(esData, (text, path) => {
		for (const phrase of staleEnglishPhrases) {
			if (text.includes(phrase)) {
				errors.push(`${esPath} ${path}: stale English phrase still present (${phrase})`);
			}
		}
	});
}

function checkGermanText(deData) {
	walkStrings(deData, (text, path) => {
		for (const phrase of staleEnglishPhrases) {
			if (text.includes(phrase)) {
				errors.push(`${dePath} ${path}: stale English phrase still present (${phrase})`);
			}
		}
	});
}

function checkItalianText(itData) {
	walkStrings(itData, (text, path) => {
		for (const phrase of staleEnglishPhrases) {
			if (text.includes(phrase)) {
				errors.push(`${itPath} ${path}: stale English phrase still present (${phrase})`);
			}
		}
	});
}

function truncate(text) {
	return text.length > 120 ? `${text.slice(0, 117)}...` : text;
}

function getChangedFiles() {
	const before = process.env.GITHUB_EVENT_BEFORE;
	const sha = process.env.GITHUB_SHA || 'HEAD';

	if (before && !/^0+$/.test(before)) {
		return gitDiffNames([before, sha]);
	}

	return gitDiffNames(['HEAD']);
}

function gitDiffNames(args) {
	try {
		const output = execFileSync('git', ['diff', '--name-only', ...args, '--', ...localePaths], {
			cwd: root,
			encoding: 'utf8'
		});

		return output.split('\n').filter(Boolean);
	} catch {
		return [];
	}
}

function checkChangedLocaleFiles() {
	const changedFiles = new Set(getChangedFiles());
	const changed = (...paths) => paths.some((path) => changedFiles.has(path));
	const frChanged = changed(frPath, documentFrPath, sectorsFrPath);
	const enChanged = changed(enPath, documentEnPath, sectorsEnPath);
	const esChanged = changed(esPath, documentEsPath, sectorsEsPath);
	const deChanged = changed(dePath, documentDePath, sectorsDePath);
	const itChanged = changed(itPath, documentItPath, sectorsItPath);

	if (frChanged && !enChanged) {
		errors.push(
			`${frPath} changed without ${enPath}. Update the English locale in the same change.`
		);
	}

	if (frChanged && !esChanged) {
		errors.push(
			`${frPath} changed without ${esPath}. Update the Spanish locale in the same change.`
		);
	}

	if (frChanged && !deChanged) {
		errors.push(
			`${frPath} changed without ${dePath}. Update the German locale in the same change.`
		);
	}

	if (frChanged && !itChanged) {
		errors.push(
			`${frPath} changed without ${itPath}. Update the Italian locale in the same change.`
		);
	}
}

const frData = readJson(frPath);
const enData = readJson(enPath);
const esData = readJson(esPath);
const deData = readJson(dePath);
const itData = readJson(itPath);
const documentFrData = readJson(documentFrPath);
const documentEnData = readJson(documentEnPath);
const documentEsData = readJson(documentEsPath);
const documentDeData = readJson(documentDePath);
const documentItData = readJson(documentItPath);
const sectorsFrData = readJson(sectorsFrPath);
const sectorsEnData = readJson(sectorsEnPath);
const sectorsEsData = readJson(sectorsEsPath);
const sectorsDeData = readJson(sectorsDePath);
const sectorsItData = readJson(sectorsItPath);

// Client references on the corporate homepage must not identify a case study.
const clientNames = [
	...(frData?.GetHomePageContent?.trust_content?.company_list ?? []).map(({ name }) => name),
	'CarInput'
];
const identifiers = clientNames.map(
	(name) =>
		new RegExp(
			`(?<![\\p{L}\\p{N}])${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\p{N}])`,
			'iu'
		)
);
for (const [locale, data, documents, sectors] of [
	['fr', frData, documentFrData, sectorsFrData],
	['en', enData, documentEnData, sectorsEnData],
	['es', esData, documentEsData, sectorsEsData],
	['de', deData, documentDeData, sectorsDeData],
	['it', itData, documentItData, sectorsItData]
]) {
	for (const item of data?.GetUseCasesContent?.use_case_list ?? []) {
		const at = `${locale} case ${item.id}`;
		if (
			item.metrics?.length !== 3 ||
			item.metrics.some((metric) => !metric?.label?.trim() || !metric?.value?.trim())
		) {
			errors.push(`${at}: provide exactly three indicators with a label and a value`);
		}
		if (!item.indexCard?.proof?.trim() || !item.indexCard?.note?.trim()) {
			errors.push(`${at}: provide a headline indicator and its context on the index card`);
		}
		if (identifiers.some((pattern) => pattern.test(JSON.stringify(item)))) {
			errors.push(`${at}: client identifier in a case study`);
		}
		if (
			!item.challenge?.trim() ||
			!item.approach?.trim() ||
			!item.details?.length ||
			!item.impact?.trim() ||
			item.expectedOutcome !== undefined ||
			/\b(?:scénario|scenario|simulation|simulación|simulazione|Szenario)\b/iu.test(
				JSON.stringify([item.indexCard, item.metrics])
			)
		) {
			errors.push(
				`${at}: provide a situation, solution, workflow and actual outcome; exclude scenario-based indicators`
			);
		}
	}
	if (identifiers.some((pattern) => pattern.test(JSON.stringify(documents?.proofs ?? [])))) {
		errors.push(`${locale}: client identifier in document-analysis project cards`);
	}
	if (identifiers.some((pattern) => pattern.test(JSON.stringify(sectors?.pages ?? [])))) {
		errors.push(`${locale}: client identifier in sector pages`);
	}
}

if (frData) {
	if (enData) compareStructure(frData, enData, enPath);
	if (esData) compareStructure(frData, esData, esPath);
	if (deData) compareStructure(frData, deData, dePath);
	if (itData) compareStructure(frData, itData, itPath);
}

if (documentFrData) {
	if (documentEnData)
		compareStructure(documentFrData, documentEnData, documentEnPath, '$.DocumentAnalysis');
	if (documentEsData)
		compareStructure(documentFrData, documentEsData, documentEsPath, '$.DocumentAnalysis');
	if (documentDeData)
		compareStructure(documentFrData, documentDeData, documentDePath, '$.DocumentAnalysis');
	if (documentItData)
		compareStructure(documentFrData, documentItData, documentItPath, '$.DocumentAnalysis');
}

if (sectorsFrData) {
	for (const [data, path] of [
		[sectorsEnData, sectorsEnPath],
		[sectorsEsData, sectorsEsPath],
		[sectorsDeData, sectorsDePath],
		[sectorsItData, sectorsItPath]
	]) {
		if (data) compareStructure(sectorsFrData, data, path, '$.Sectors');
	}
}

if (enData) {
	checkEnglishText(enData);
}
if (sectorsEnData) {
	checkEnglishText(sectorsEnData, sectorsEnPath);
}
if (documentEnData) {
	checkEnglishText(documentEnData);
}

if (esData) checkSpanishText(esData);
if (deData) checkGermanText(deData);
if (itData) checkItalianText(itData);

checkChangedLocaleFiles();

if (errors.length > 0) {
	console.error('i18n parity check failed:');
	for (const error of errors) {
		console.error(`- ${error}`);
	}
	process.exit(1);
}

console.log('i18n parity check passed');
