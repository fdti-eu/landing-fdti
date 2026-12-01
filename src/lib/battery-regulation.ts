import type { Lang } from '#lib/data.ts';

export type BatteryObligation = {
	name: string;
	article: string;
	scope: string;
	timeline: string;
	dataNeeds: string;
};

export type BatteryRoleCard = {
	actor: string;
	role: string;
	obligations: string;
};

export type BatteryProofLink = {
	label: string;
	title: string;
	text: string;
	path: string;
	cta: string;
};

export type BatterySourceLink = {
	label: string;
	url: string;
	note: string;
};

export type BatteryRegulationGuide = {
	metaTitle: string;
	metaDescription: string;
	hero: {
		label: string;
		title: string;
		description: string;
		terms: string[];
	};
	producerSection: {
		id: string;
		navLabel: string;
		title: string;
		situation: string;
		cards: BatteryRoleCard[];
		rule: string;
		result: string;
	};
	obligationsSection: {
		id: string;
		navLabel: string;
		title: string;
		situation: string;
		columns: {
			obligation: string;
			scope: string;
			timeline: string;
			data: string;
		};
		items: BatteryObligation[];
		rule: string;
		result: string;
	};
	recyclerSection: {
		id: string;
		navLabel: string;
		title: string;
		situation: string;
		actions: string[];
		data: string[];
		rule: string;
		result: string;
		proofsLabel: string;
		proofs: BatteryProofLink[];
		sourcesTitle: string;
		sourcesNote: string;
		sources: BatterySourceLink[];
	};
	modulesHeading: {
		eyebrow: string;
		title: string;
	};
};

export const batteryRegulation: Partial<Record<Lang, BatteryRegulationGuide>> = {
	fr: {
		metaTitle: 'Filière batteries et règlement (UE) 2023/1542 | FDTI',
		metaDescription:
			'Producteurs REP, fabricants de batteries, opérateurs de seconde vie et recycleurs : les obligations du règlement (UE) 2023/1542 et les applications développées par FDTI.',
		hero: {
			label: 'Filière batteries · Règlement (UE) 2023/1542',
			title:
				'La filière batteries s’organise autour de ceux qui mettent les batteries sur le marché.',
			description:
				'Responsabilité élargie des producteurs (REP), passeport numérique de batterie, contenu recyclé, empreinte carbone et devoir de diligence : le règlement européen (UE) 2023/1542 crée une chaîne de preuves de la fabrication jusqu’au recyclage. Nous développons les applications qui relient les producteurs, leurs réseaux de détenteurs et les recycleurs.',
			terms: [
				'Règlement (UE) 2023/1542',
				'Passeport batterie · 18 fév. 2027',
				'Contenu recyclé & preuves recycleurs'
			]
		},
		producerSection: {
			id: 'producteur-rep',
			navLabel: 'Producteur REP et fabricants',
			title: 'Qui est « producteur » soumis à la REP batteries ?',
			situation:
				'Dans le règlement (UE) 2023/1542 (articles 3 et 56), le producteur soumis à la REP n’est pas nécessairement celui qui fabrique les cellules. C’est l’opérateur qui met la batterie à disposition pour la première fois sur le marché d’un État membre, y compris lorsqu’elle est incorporée dans un véhicule, un moyen de transport léger ou un appareil.',
			cards: [
				{
					actor: 'Constructeur ou importateur de véhicules et d’équipements',
					role: 'Producteur REP sur les batteries incorporées',
					obligations:
						'Pour une batterie montée dans un véhicule neuf, un vélo électrique ou un appareil, le producteur REP dans le pays est en règle générale celui qui commercialise le produit fini. Il organise et finance la collecte, le suivi et le traitement des déchets de batteries, puis justifie leur devenir.'
				},
				{
					actor: 'Fabricant de cellules, modules ou packs',
					role: 'Producteur REP en vente directe · fournisseur de données en OEM',
					obligations:
						'Il est soumis à la REP pour ce qu’il met directement sur un marché national : stockage stationnaire, batteries industrielles, pièces de rechange sous sa marque. Lorsqu’il fournit des cellules ou des modules à un constructeur ou un intégrateur, l’article 39 l’oblige à transmettre gratuitement la documentation nécessaire à la conformité.'
				},
				{
					actor: 'Opérateur de seconde vie ou de remanufacturage',
					role: 'Nouveau fabricant et nouveau producteur',
					obligations:
						'Tout opérateur qui remet sur le marché une batterie issue d’une préparation en vue du réemploi, d’une réaffectation ou d’un remanufacturage devient fabricant et producteur de cette batterie (articles 38 et 56) et lui associe un nouveau passeport relié à celui d’origine (article 77).'
				}
			],
			rule: 'La responsabilité REP s’apprécie État membre par État membre, y compris en vente à distance directe aux utilisateurs finaux (avec mandataire REP obligatoire selon l’article 56, paragraphe 3).',
			result:
				'Un même acteur industriel peut être fournisseur de données sur une ligne OEM et producteur REP en direct sur le stockage stationnaire ou la rechange : ses outils doivent distinguer chaque rôle et chaque flux.'
		},
		obligationsSection: {
			id: 'obligations-tracabilite',
			navLabel: 'Traçabilité (UE 2023/1542)',
			title: 'Quatre obligations de traçabilité qui structurent les données de la filière.',
			situation:
				'Au-delà de la collecte et du recyclage en fin de vie, le règlement (UE) 2023/1542 impose aux fabricants et aux metteurs sur le marché de produire, conserver et partager des données vérifiables sur chaque modèle ou chaque batterie.',
			columns: {
				obligation: 'Obligation',
				scope: 'Catégories visées',
				timeline: 'Échéance vérifiée',
				data: 'Données et preuves attendues'
			},
			items: [
				{
					name: 'Passeport numérique de batterie',
					article: 'Art. 77–78, annexe XIII',
					scope:
						'Batteries de véhicules électriques (VE), batteries industrielles > 2 kWh et batteries de moyens de transport légers (MTL : vélos, trottinettes et cat. L ≤ 25 kg).',
					timeline: '18 février 2027.',
					dataNeeds:
						'Enregistrement électronique par batterie, accessible via code QR et identifiant unique dans le registre européen, avec droits d’accès distincts (public, autorités, réparateurs, seconde vie, recycleurs).'
				},
				{
					name: 'Contenu recyclé',
					article: 'Art. 8',
					scope:
						'VE, industrielles > 2 kWh (hors stockage exclusivement externe) et SLI (démarrage) dès 2028/2031 ; MTL à partir de 2033/2036.',
					timeline:
						'Documentation dès le 18 août 2028 (ou 24 mois après l’acte délégué). Seuils minimaux au 18 août 2031 (16 % cobalt, 85 % plomb, 6 % lithium, 6 % nickel), puis relevés au 18 août 2036.',
					dataNeeds:
						'Part de cobalt, lithium et nickel recyclés dans les matières actives, et de plomb recyclé dans la batterie, justifiée par modèle, par an et par unité de fabrication.'
				},
				{
					name: 'Empreinte carbone',
					article: 'Art. 7, annexe II',
					scope: 'VE, industrielles rechargeables > 2 kWh et MTL.',
					timeline:
						'Échéances conditionnées à l’entrée en vigueur des actes délégués et d’exécution de la Commission (12 à 18 mois après adoption si cette date est postérieure aux dates cibles).',
					dataNeeds:
						'Déclaration d’empreinte carbone par modèle et par usine (kg CO₂e / kWh), puis étiquetage de classe de performance et respect d’un seuil maximal sur le cycle de vie.'
				},
				{
					name: 'Devoir de diligence matières premières',
					article: 'Chap. VII (art. 47–52) · mod. (UE) 2025/1561',
					scope:
						'Opérateurs mettant des batteries sur le marché au-dessus du seuil de chiffre d’affaires applicable (cobalt, lithium, nickel, graphite naturel).',
					timeline:
						'Reporté de deux ans au 18 août 2027 par le règlement (UE) 2025/1561 du 18 juillet 2025.',
					dataNeeds:
						'Système de traçabilité et de chaîne de contrôle amont, gestion des risques sociaux et environnementaux, vérification et audits périodiques par un organisme notifié.'
				}
			],
			rule: 'Plusieurs dates d’application (empreinte carbone, déclaration de contenu recyclé) dépendent de l’entrée en vigueur des actes délégués correspondants. Le seuil d’exemption du devoir de diligence (40 M€ de CA net consolidé dans le texte consolidé au 13 août 2026) fait également l’objet d’une proposition européenne de révision pour les petites entreprises de taille intermédiaire.',
			result:
				'Ces obligations ne peuvent pas être tenues dans des tableurs isolés : elles exigent un dossier fiable par batterie ou par lot, relié aux référentiels internes, aux fournisseurs et aux partenaires de fin de vie.'
		},
		recyclerSection: {
			id: 'maillon-recycleurs',
			navLabel: 'Le maillon recycleurs',
			title:
				'La preuve du contenu recyclé et de la conformité REP dépend des données des recycleurs.',
			situation:
				'Un metteur sur le marché ne peut pas démontrer seul ce qu’une batterie est devenue ni attester la part de matières réellement valorisées. Entre la dépose sur site, le transport ADR, la pesée en usine, le traitement et la matière récupérée, chaque rupture de saisie détruit la preuve.',
			actions: [
				'Côté metteur sur le marché (constructeur, industriel, détenteur) : nous outillons la déclaration par numéro de véhicule ou de batterie, l’application des règles d’orientation pays par pays, la mise en vente des lots de seconde vie et le suivi de chaque dossier jusqu’au certificat de traitement.',
				'Côté recycleur : nous relions les déclarations transmises par les détenteurs ou les constructeurs aux enlèvements, listes de colisage, bordereaux Trackdéchets, pesées en réception et certificats de recyclage.',
				'Entre les deux maillons : API, webhooks et statuts partagés évitent la double saisie et préparent la circulation des données attendues par les déclarations REP (article 75), les rendements de recyclage (article 71) et la clôture du passeport batterie (article 77).'
			],
			data: [
				'Identifiant batterie / VIN / BIN et référentiel',
				'État, diagnostic, code EWC et transport ADR',
				'Poids pesé en réception et bordereau (BSD)',
				'Orientation seconde vie ou certificat de recyclage'
			],
			rule: 'Nous distinguons ce qui est déjà en production dans nos plateformes (déclarations, orientation REP, colisage, Trackdéchets, réceptions, seconde vie et certificats) de ce qui se cadre avec vos équipes selon votre rôle (connecteurs passeport batterie, collecte documentaire fournisseurs ou consolidation multi-sites).',
			result:
				'Vous partez d’une expertise déjà mise en production des deux côtés de la filière — producteur et recycleur — pour construire des outils adaptés à vos flux réels plutôt qu’un logiciel générique.',
			proofsLabel: 'Réalisations batteries en production',
			proofs: [
				{
					label: 'Producteur REP · 19 pays',
					title: 'Un constructeur oriente et suit chaque batterie de sa filière REP en Europe',
					text: 'Dossier unique par batterie, moteur de règles d’orientation, échanges API avec les prestataires, marketplace seconde vie et suivi jusqu’au certificat de traitement.',
					path: '/realisations/marketplace-batteries',
					cta: 'Voir la réalisation'
				},
				{
					label: 'Recycleur · Opérations & REP',
					title:
						'Du garage au site de traitement, le recycleur suit chaque batterie de la filière REP',
					text: 'Déclarations détenteurs, reprise des flux constructeur, listes de colisage, suivi collecte mobile, connexion Trackdéchets, pesées et certificats de traitement.',
					path: '/realisations/plateforme-operations-recyclage-batteries',
					cta: 'Voir la réalisation'
				}
			],
			sourcesTitle: 'Textes officiels vérifiés sur EUR-Lex',
			sourcesNote:
				'Vérifié le 1er décembre 2026 sur EUR-Lex. Ces références documentent le cadre légal ; elles ne remplacent pas un avis juridique propre à votre organisation.',
			sources: [
				{
					label: 'Règlement (UE) 2023/1542 — texte consolidé au 13 août 2026 (CELEX 02023R1542)',
					url: 'https://eur-lex.europa.eu/legal-content/FR/TXT/HTML/?uri=CELEX:02023R1542-20260813',
					note: 'Définition du producteur (art. 3 point 47), empreinte carbone (art. 7), contenu recyclé (art. 8), obligations fournisseurs de cellules/modules (art. 39), REP (art. 56), rendements et déclarations (art. 71 et 75), passeport batterie (art. 77–78, annexe XIII).'
				},
				{
					label: 'Règlement (UE) 2025/1561 du 18 juillet 2025 (JO L 2025/1561)',
					url: 'https://eur-lex.europa.eu/legal-content/FR/TXT/HTML/?uri=OJ:L_202501561',
					note: 'Report de deux ans des obligations de devoir de diligence à l’égard des batteries, au 18 août 2027 (modification de l’art. 48).'
				},
				{
					label: 'Règlement (UE) 2026/1738 du 8 juillet 2026 (JO L 2026/1738)',
					url: 'https://eur-lex.europa.eu/legal-content/FR/TXT/HTML/?uri=OJ:L_202601738',
					note: 'Circularité des véhicules et gestion des véhicules hors d’usage, articulé avec le règlement (UE) 2023/1542.'
				}
			]
		},
		modulesHeading: {
			eyebrow: 'Modules opérationnels développés',
			title: 'Comment ces obligations se traduisent dans les applications terrain.'
		}
	},
	en: {
		metaTitle: 'Battery sector and Regulation (EU) 2023/1542 | FDTI',
		metaDescription:
			'EPR producers, battery manufacturers, second-life operators and recyclers: obligations under Regulation (EU) 2023/1542 and the business applications built by FDTI.',
		hero: {
			label: 'Battery sector · Regulation (EU) 2023/1542',
			title:
				'The battery value chain revolves around the operators who place batteries on the market.',
			description:
				'Extended producer responsibility (EPR), digital battery passport, recycled content, carbon footprint and raw-material due diligence: Regulation (EU) 2023/1542 creates an unbroken chain of evidence from manufacturing to recycling. We build the operational applications connecting producers, battery holders and recyclers.',
			terms: [
				'Regulation (EU) 2023/1542',
				'Battery passport · 18 Feb 2027',
				'Recycled content & recycler evidence'
			]
		},
		producerSection: {
			id: 'producteur-rep',
			navLabel: 'EPR producer & manufacturers',
			title: 'Who is the "producer" subject to battery EPR?',
			situation:
				'Under Regulation (EU) 2023/1542 (Articles 3 and 56), the producer bearing EPR obligations is not necessarily the cell maker. It is the economic operator that makes a battery available for the first time within a Member State, including batteries incorporated into vehicles, light means of transport or appliances.',
			cards: [
				{
					actor: 'Vehicle and equipment manufacturers or importers',
					role: 'EPR producer for incorporated batteries',
					obligations:
						'For a battery fitted inside a new vehicle, e-bike or appliance, the EPR producer in that country is generally the company placing the finished product on the market. It organizes and funds collection, tracking and waste treatment, and must prove what happened to each battery.'
				},
				{
					actor: 'Cell, module or pack manufacturers',
					role: 'EPR producer for direct sales · compliance data supplier for OEMs',
					obligations:
						'They carry EPR obligations only for batteries they place directly on a national market: stationary energy storage, industrial batteries and spare parts sold under their own brand. Even when supplying cells or modules to an OEM or integrator, Article 39 requires them to provide the compliance documentation free of charge.'
				},
				{
					actor: 'Second-life and remanufacturing operators',
					role: 'New manufacturer and new EPR producer',
					obligations:
						'Any operator placing on the market a battery resulting from preparation for reuse, repurposing or remanufacturing becomes its manufacturer and EPR producer (Articles 38 and 56), and must issue a new battery passport linked to the original one (Article 77).'
				}
			],
			rule: 'EPR status applies Member State by Member State, including direct distance sales to end-users (which require an authorized EPR representative under Article 56(3)).',
			result:
				'The same industrial company can act as a compliance-data supplier on OEM lines and as a direct EPR producer on stationary storage or replacement packs: its software must separate each role and data flow.'
		},
		obligationsSection: {
			id: 'obligations-tracabilite',
			navLabel: 'Traceability (EU 2023/1542)',
			title: 'Four traceability obligations shaping battery data across the value chain.',
			situation:
				'Beyond end-of-life collection and recycling, Regulation (EU) 2023/1542 requires manufacturers and operators placing batteries on the EU market to produce, retain and share verifiable data per model or per individual battery.',
			columns: {
				obligation: 'Obligation',
				scope: 'Battery categories in scope',
				timeline: 'Verified timeline',
				data: 'Required data and evidence'
			},
			items: [
				{
					name: 'Digital battery passport',
					article: 'Art. 77–78, Annex XIII',
					scope:
						'Electric vehicle (EV) batteries, industrial batteries > 2 kWh, and light means of transport (LMT) batteries (e-bikes, e-scooters and L-category vehicles ≤ 25 kg).',
					timeline: '18 February 2027.',
					dataNeeds:
						'Individual electronic record accessible via QR code and unique identifier registered in the EU registry, with role-based access (public, authorities, repairers, second-life operators and recyclers).'
				},
				{
					name: 'Recycled content',
					article: 'Art. 8',
					scope:
						'EV, industrial > 2 kWh (excluding exclusively external storage) and SLI (starter) batteries from 2028/2031; LMT batteries from 2033/2036.',
					timeline:
						'Documentation from 18 August 2028 (or 24 months after the delegated act enters into force, whichever is later). Minimum shares from 18 August 2031 (16% cobalt, 85% lead, 6% lithium, 6% nickel), raised on 18 August 2036.',
					dataNeeds:
						'Share of recycled cobalt, lithium and nickel in active materials, and recycled lead in the battery, documented per battery model, per year and per manufacturing plant.'
				},
				{
					name: 'Carbon footprint',
					article: 'Art. 7, Annex II',
					scope: 'EV batteries, rechargeable industrial batteries > 2 kWh and LMT batteries.',
					timeline:
						'Application dates are conditional on the entry into force of Commission delegated and implementing acts (12 to 18 months after adoption where later than the baseline dates).',
					dataNeeds:
						'Carbon footprint declaration per model and manufacturing plant (kg CO2e / kWh), followed by performance class labelling and lifecycle maximum thresholds.'
				},
				{
					name: 'Raw-material due diligence',
					article: 'Chapter VII (Art. 47–52) · amended by (EU) 2025/1561',
					scope:
						'Economic operators placing batteries on the market above the applicable turnover threshold (cobalt, lithium, nickel and natural graphite).',
					timeline:
						'Postponed by two years to 18 August 2027 by Regulation (EU) 2025/1561 of 18 July 2025.',
					dataNeeds:
						'Upstream chain-of-custody and traceability system, social and environmental risk management, and third-party verification and periodic audits by a notified body.'
				}
			],
			rule: 'Several effective dates (carbon footprint and recycled-content declarations) depend on when the corresponding Commission delegated acts enter into force. The due-diligence exemption threshold (€40M consolidated net turnover in the consolidated text as of 13 August 2026) is also subject to an EU simplification proposal for small mid-cap companies.',
			result:
				'These obligations cannot be managed in disconnected spreadsheets: they require a reliable record per battery or batch, connected to internal master data, suppliers and end-of-life partners.'
		},
		recyclerSection: {
			id: 'maillon-recycleurs',
			navLabel: 'The recycler link',
			title: 'Proving recycled content and EPR compliance depends on recycler data.',
			situation:
				'An operator placing batteries on the market cannot prove on its own what became of a battery or substantiate recovered material shares. Between removal on site, ADR transport, plant weigh-in, treatment and material recovery, every manual handoff breaks the audit trail.',
			actions: [
				'On the producer side (carmakers, industrial operators, holders): we build workflows covering vehicle or battery identification, country-specific routing rules, second-life lot auctions and file tracking through to the treatment certificate.',
				'On the recycler side: we connect holder or producer declarations to pickups, packing lists, Trackdéchets tracking forms, weigh-in receipts and recycling certificates.',
				'Between both sides: APIs, webhooks and shared statuses eliminate re-entry and structure the operational evidence needed for EPR reporting (Article 75), recycling efficiency tracking (Article 71) and closing the battery passport after recycling (Article 77).'
			],
			data: [
				'Battery ID / VIN / BIN and reference data',
				'Condition, diagnostics, EWC code and ADR transport',
				'Weighed receipt and waste tracking form',
				'Second-life routing or recycling certificate'
			],
			rule: 'We separate what is already live in our production platforms (declarations, EPR routing, packing lists, waste forms, receipts, second-life lots and certificates) from what we scope with your teams based on your role (battery passport connectors, supplier document collection or multi-site consolidation).',
			result:
				'You start from software expertise already proven on both sides of the value chain—producer and recycler—to build tools around your actual flows rather than a generic package.',
			proofsLabel: 'Battery platforms in production',
			proofs: [
				{
					label: 'EPR producer · 19 countries',
					title: 'A carmaker routes and tracks every battery in its European EPR scheme',
					text: 'Single file per battery, routing rules engine, API exchanges with service providers, second-life marketplace and tracking through to the treatment certificate.',
					path: '/realisations/marketplace-batteries',
					cta: 'View case study'
				},
				{
					label: 'Recycler · Operations & EPR',
					title: 'From workshop to treatment plant, a recycler tracks every EPR battery',
					text: 'Holder declarations, intake from a carmaker platform, packing lists, mobile pickup tracking, waste tracking forms, weighed receipts and recycling certificates.',
					path: '/realisations/battery-recycling-operations-platform',
					cta: 'View case study'
				}
			],
			sourcesTitle: 'Official texts verified on EUR-Lex',
			sourcesNote:
				'Verified on 1 December 2026 on EUR-Lex. These links document the legal framework and do not constitute legal advice for your organization.',
			sources: [
				{
					label:
						'Regulation (EU) 2023/1542 — consolidated text as of 13 August 2026 (CELEX 02023R1542)',
					url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02023R1542-20260813',
					note: 'Producer definition (Art. 3(47)), carbon footprint (Art. 7), recycled content (Art. 8), cell/module supplier obligations (Art. 39), EPR (Art. 56), recycling targets and reporting (Art. 71 & 75), battery passport (Art. 77–78, Annex XIII).'
				},
				{
					label: 'Regulation (EU) 2025/1561 of 18 July 2025 (OJ L 2025/1561)',
					url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202501561',
					note: 'Two-year postponement of battery due diligence obligations to 18 August 2027 (amending Art. 48).'
				},
				{
					label: 'Regulation (EU) 2026/1738 of 8 July 2026 (OJ L 2026/1738)',
					url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202601738',
					note: 'Circularity requirements for vehicle design and end-of-life vehicles, aligned with Regulation (EU) 2023/1542.'
				}
			]
		},
		modulesHeading: {
			eyebrow: 'Operational modules built in production',
			title: 'How these obligations translate into field applications.'
		}
	}
};
