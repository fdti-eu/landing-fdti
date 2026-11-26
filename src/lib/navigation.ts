import type { Lang } from '#lib/data.ts';

export const navigationCopy: Record<
	Lang,
	{
		sectors: string;
		circular: string;
		work: string;
		contact: string;
		sectorIntro: string;
		sectorLink: string;
	}
> = {
	fr: {
		sectors: 'Filières',
		circular: 'Économie circulaire',
		work: 'Réalisations',
		contact: 'Parlons de votre projet',
		sectorIntro:
			'Des logiciels adaptés aux acteurs, aux flux et aux contraintes de chaque filière.',
		sectorLink: 'Explorer nos filières'
	},
	en: {
		sectors: 'Sectors',
		circular: 'Circular economy',
		work: 'Work',
		contact: 'Discuss your project',
		sectorIntro: 'Software tailored to the stakeholders, flows and constraints of each sector.',
		sectorLink: 'Explore our sectors'
	},
	es: {
		sectors: 'Sectores',
		circular: 'Economía circular',
		work: 'Proyectos',
		contact: 'Hablemos de su proyecto',
		sectorIntro: 'Software adaptado a los actores, flujos y requisitos de cada sector.',
		sectorLink: 'Explorar nuestros sectores'
	},
	de: {
		sectors: 'Branchen',
		circular: 'Kreislaufwirtschaft',
		work: 'Referenzen',
		contact: 'Ihr Projekt besprechen',
		sectorIntro: 'Software für die Akteure, Abläufe und Anforderungen jeder Branche.',
		sectorLink: 'Unsere Branchen entdecken'
	},
	it: {
		sectors: 'Settori',
		circular: 'Economia circolare',
		work: 'Progetti',
		contact: 'Parliamo del vostro progetto',
		sectorIntro: 'Software adatto agli attori, ai flussi e ai requisiti di ogni settore.',
		sectorLink: 'Esplorare i nostri settori'
	}
};

export const sectorCopy = {
	fr: {
		home: 'Accueil',
		all: 'Toutes les filières'
	},
	en: {
		home: 'Home',
		all: 'All sectors'
	},
	es: {
		home: 'Inicio',
		all: 'Todos los sectores'
	},
	de: {
		home: 'Startseite',
		all: 'Alle Branchen'
	},
	it: {
		home: 'Home',
		all: 'Tutti i settori'
	}
} satisfies Record<Lang, Record<'home' | 'all', string>>;
