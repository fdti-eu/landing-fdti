import type { Lang } from '#lib/data.ts';

export type BatteryObligation = {
	name: string;
	article: string;
	articleNumber: number;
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
		vehicles: { title: string; battery: string; treatment: string };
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

export const batteryRegulation: Record<Lang, BatteryRegulationGuide> = {
	fr: {
		metaTitle: 'Filière batteries et règlement (UE) 2023/1542 | FDTI',
		metaDescription:
			'Producteurs REP, fabricants de batteries, opérateurs de seconde vie et recycleurs : les obligations du règlement (UE) 2023/1542 et les applications développées par FDTI.',
		hero: {
			label: 'Filière batteries · Règlement (UE) 2023/1542',
			title: 'Suivre une batterie quand elle change de mains',
			description:
				'Un atelier dépose une batterie. Qui décide si elle peut servir à nouveau ? Comment le producteur sait-il qu’elle a été traitée ? Nous développons les applications qui relient le diagnostic de l’atelier, la décision de reprise et la réception chez le recycleur.',
			terms: [
				'Règlement (UE) 2023/1542',
				'Passeport batterie · 18 fév. 2027',
				'Seconde vie et recyclage'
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
						'Après préparation en vue du réemploi, réaffectation ou remanufacturage, il faut identifier qui remet la batterie sur le marché et dans quel pays (articles 38 et 56). Pour une batterie soumise au passeport, le nouveau passeport renvoie à celui de la batterie d’origine (article 77).'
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
					articleNumber: 77,
					scope:
						'Batteries de véhicules électriques (VE), batteries industrielles de plus de 2 kWh et batteries de moyens de transport légers (MTL). Pour ces dernières, la limite de 25 kg porte sur la batterie.',
					timeline: '18 février 2027.',
					dataNeeds:
						'Enregistrement électronique par batterie, accessible via code QR et identifiant unique dans le registre européen, avec droits d’accès distincts (public, autorités, réparateurs, seconde vie, recycleurs).'
				},
				{
					name: 'Contenu recyclé',
					article: 'Art. 8',
					articleNumber: 8,
					scope:
						'VE, industrielles > 2 kWh (hors stockage exclusivement externe) et SLI (démarrage) dès 2028/2031 ; MTL à partir de 2033/2036.',
					timeline:
						'Pour les trois premières catégories, documentation au 18 août 2028 ou 24 mois après l’entrée en vigueur de l’acte délégué, si cette date est plus tardive. Premiers seuils au 18 août 2031 : 16 % de cobalt, 85 % de plomb, 6 % de lithium et 6 % de nickel.',
					dataNeeds:
						'Part de cobalt, lithium et nickel recyclés dans les matières actives, et de plomb recyclé dans la batterie, justifiée par modèle, par an et par unité de fabrication.'
				},
				{
					name: 'Empreinte carbone',
					article: 'Art. 7, annexe II',
					articleNumber: 7,
					scope: 'VE, industrielles rechargeables > 2 kWh et MTL.',
					timeline:
						'Le calendrier dépend de la catégorie de batterie et de l’entrée en vigueur des actes délégués et d’exécution.',
					dataNeeds:
						'Déclaration d’empreinte carbone par modèle et par usine (kg CO₂e / kWh), puis étiquetage de classe de performance et respect d’un seuil maximal sur le cycle de vie.'
				},
				{
					name: 'Devoir de diligence matières premières',
					article: 'Chap. VII (art. 47–52) · mod. (UE) 2025/1561',
					articleNumber: 48,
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
			navLabel: 'De la dépose au traitement',
			title: 'De la batterie déposée au lot traité',
			situation:
				'L’atelier identifie une batterie par son numéro de série. Le transporteur enlève plusieurs batteries sur une palette. Le recycleur pèse un lot. Pour répondre au producteur qui demande ce qu’est devenue sa batterie, il faut retrouver le lien entre ces trois références.',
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
			rule: 'Le certificat de traitement documente le devenir du lot. Pour justifier le contenu recyclé d’une batterie neuve, le fabricant doit aussi documenter les matières incorporées, par modèle, par usine et par année.',
			result:
				'À partir du dossier de reprise, vos équipes retrouvent le lot de seconde vie ou le justificatif de traitement correspondant. Les deux réalisations ci-dessous montrent le parcours côté producteur et côté recycleur.',
			proofsLabel: 'Réalisations batteries en production',
			vehicles: {
				title: 'Quand un camion, un bus ou un deux-roues électrique arrive en fin de vie',
				battery:
					'Sur un camion ou un bus électrique ou hybride, la batterie de traction est une batterie de véhicule électrique. Sur une moto ou un scooter de catégorie L, elle relève de cette catégorie au-delà de 25 kg ; à 25 kg ou moins, elle peut relever des batteries de moyens de transport légers si elle en remplit les critères. Dans les deux cas, le passeport concerne les batteries mises sur le marché ou mises en service à partir du 18 février 2027.',
				treatment:
					'À partir du 1er septembre 2031, les règles de collecte et de traitement des véhicules hors d’usage (VHU) s’étendent notamment aux camions, bus et véhicules de catégorie L visés par le règlement. Le centre de traitement autorisé extrait les batteries séparément et les stocke dans une zone dédiée. Pour suivre leur devenir, il faut pouvoir relier le véhicule reçu, chaque batterie déposée et le lot remis au recycleur.'
			},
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
			title: 'Tracking a battery as it changes hands',
			description:
				'A workshop removes a battery. Who decides whether it can be used again? How does the producer know it was treated? We build applications that connect the workshop diagnosis, the take-back decision and the receipt at the recycling plant.',
			terms: [
				'Regulation (EU) 2023/1542',
				'Battery passport · 18 Feb 2027',
				'Second life and recycling'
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
						'After preparation for reuse, repurposing or remanufacturing, identify who places the battery back on the market and in which country (Articles 38 and 56). For batteries subject to the passport requirement, the new passport links to the original (Article 77).'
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
					articleNumber: 77,
					scope:
						'Electric vehicle (EV) batteries, industrial batteries over 2 kWh and light means of transport (LMT) batteries. For LMT batteries, the 25 kg limit applies to the battery itself.',
					timeline: '18 February 2027.',
					dataNeeds:
						'Individual electronic record accessible via QR code and unique identifier registered in the EU registry, with role-based access (public, authorities, repairers, second-life operators and recyclers).'
				},
				{
					name: 'Recycled content',
					article: 'Art. 8',
					articleNumber: 8,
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
					articleNumber: 7,
					scope: 'EV batteries, rechargeable industrial batteries > 2 kWh and LMT batteries.',
					timeline:
						'The timetable depends on the battery category and on when the delegated and implementing acts enter into force.',
					dataNeeds:
						'Carbon footprint declaration per model and manufacturing plant (kg CO2e / kWh), followed by performance class labelling and lifecycle maximum thresholds.'
				},
				{
					name: 'Raw-material due diligence',
					article: 'Chapter VII (Art. 47–52) · amended by (EU) 2025/1561',
					articleNumber: 48,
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
			navLabel: 'From removal to treatment',
			title: 'From a single battery to a treatment batch',
			situation:
				'The workshop records a serial number. The carrier collects a pallet of batteries. The recycler weighs a batch. When a producer asks what happened to one battery, the answer depends on being able to match those three records.',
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
			rule: 'A treatment certificate records what happened to a batch. To substantiate recycled content in a new battery, the manufacturer also needs records of the materials used, by model, plant and year.',
			result:
				'From the take-back record, your team can find the second-life lot or the corresponding treatment certificate. The two case studies below show how this works for the producer and the recycler.',
			proofsLabel: 'Battery platforms in production',
			vehicles: {
				title: 'When an electric truck, bus or motorcycle reaches end of life',
				battery:
					'The traction battery in an electric or hybrid truck or bus is an electric vehicle battery. In a category L motorcycle or moped, a traction battery over 25 kg falls into that category; at 25 kg or less, it may qualify as a light means of transport battery if it meets the other criteria. Both categories require a passport for batteries placed on the market or put into service from 18 February 2027.',
				treatment:
					'From 1 September 2031, end-of-life vehicle collection and treatment rules extend to trucks, buses and category L vehicles within the regulation’s scope. The authorised treatment facility removes the batteries separately and stores them in a designated area. Tracking their destination means linking the incoming vehicle, each battery removed and the batch sent to the recycler.'
			},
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
	},
	es: {
		metaTitle: 'Sector de las baterías y Reglamento (UE) 2023/1542 | FDTI',
		metaDescription:
			'Las obligaciones de productores, fabricantes, operadores de segunda vida y recicladores, y las aplicaciones que desarrollamos para seguir las baterías.',
		hero: {
			label: 'Sector de las baterías · Reglamento (UE) 2023/1542',
			title: 'Seguir una batería cuando cambia de manos',
			description:
				'Un taller retira una batería. ¿Quién decide si se puede volver a utilizar? ¿Cómo sabe el productor que se ha tratado? Desarrollamos aplicaciones que conectan el diagnóstico del taller, la decisión sobre el destino de la batería y su recepción en la planta de reciclaje.',
			terms: [
				'Reglamento (UE) 2023/1542',
				'Pasaporte de la batería · 18 feb. 2027',
				'Segunda vida y reciclado'
			]
		},
		producerSection: {
			id: 'producteur-rep',
			navLabel: 'Productores y fabricantes',
			title: '¿Quién asume la responsabilidad ampliada del productor de baterías?',
			situation:
				'Según los artículos 3 y 56, no tiene por qué ser el fabricante de las celdas. Importa quién suministra por primera vez la batería en un Estado miembro, incluso si está incorporada en un vehículo, un medio de transporte ligero o un aparato.',
			cards: [
				{
					actor: 'Fabricante o importador de vehículos y equipos',
					role: 'Responsabilidad por las baterías incorporadas',
					obligations:
						'Cuando se vende un vehículo nuevo, una bicicleta eléctrica o un aparato con batería, suele asumir esa responsabilidad quien comercializa el producto acabado en el país. Organiza y financia la recogida y el tratamiento de los residuos de baterías y documenta su destino.'
				},
				{
					actor: 'Fabricante de celdas, módulos o conjuntos de baterías',
					role: 'Venta directa y suministro a otros fabricantes',
					obligations:
						'Puede ser productor cuando introduce baterías en un mercado nacional, por ejemplo para almacenamiento estacionario, uso industrial o recambio bajo su marca. Si suministra celdas o módulos a un integrador, el artículo 39 le exige facilitar gratuitamente la documentación necesaria para acreditar la conformidad.'
				},
				{
					actor: 'Operador de segunda vida o de remanufacturación',
					role: 'Nuevo fabricante y nuevo productor',
					obligations:
						'Tras la preparación para la reutilización, la adaptación o la remanufacturación, hay que identificar quién vuelve a introducir la batería en el mercado y en qué país (artículos 38 y 56). Si la batería requiere pasaporte, el nuevo remite al original (artículo 77).'
				}
			],
			rule: 'La responsabilidad ampliada del productor (RAP) se determina por Estado miembro. También se aplica a la venta a distancia directa al usuario final, con representante autorizado en los supuestos del artículo 56, apartado 3.',
			result:
				'Una empresa puede suministrar datos a un fabricante de equipos y asumir la RAP en la venta de baterías de recambio. Sus herramientas deben distinguir ambas operaciones.'
		},
		obligationsSection: {
			id: 'obligations-tracabilite',
			navLabel: 'Trazabilidad (UE 2023/1542)',
			title: 'Cuatro obligaciones que determinan qué datos hay que conservar',
			situation:
				'Además de recoger y reciclar las baterías al final de su vida útil, los operadores deben generar, conservar y compartir datos verificables. Según la obligación, se refieren a un modelo o a una batería concreta.',
			columns: {
				obligation: 'Obligación',
				scope: 'Categorías afectadas',
				timeline: 'Plazo de aplicación',
				data: 'Datos y justificantes'
			},
			items: [
				{
					name: 'Pasaporte de la batería',
					article: 'Arts. 77–78 y anexo XIII',
					articleNumber: 77,
					scope:
						'Baterías para vehículos eléctricos, baterías industriales de más de 2 kWh y baterías para medios de transporte ligeros. En esta última categoría, el límite de 25 kg se refiere a la batería.',
					timeline: '18 de febrero de 2027.',
					dataNeeds:
						'Registro electrónico individual accesible mediante un código QR y un identificador único. Los derechos de acceso difieren para el público, las autoridades, los reparadores y los operadores de segunda vida y reciclado.'
				},
				{
					name: 'Contenido reciclado',
					article: 'Art. 8',
					articleNumber: 8,
					scope:
						'Baterías para vehículos eléctricos, industriales de más de 2 kWh (salvo las de almacenamiento exclusivamente externo) y de arranque, alumbrado y encendido: 2028/2031. Para medios de transporte ligeros: 2033/2036.',
					timeline:
						'Para las tres primeras categorías, documentación desde el 18 de agosto de 2028 o 24 meses después de la entrada en vigor del acto delegado, si esta fecha es posterior. Mínimos desde el 18 de agosto de 2031: 16 % de cobalto, 85 % de plomo, 6 % de litio y 6 % de níquel.',
					dataNeeds:
						'Proporción de cobalto, litio y níquel reciclados en los materiales activos y de plomo reciclado en la batería, por modelo, año y planta de fabricación.'
				},
				{
					name: 'Huella de carbono',
					article: 'Art. 7 y anexo II',
					articleNumber: 7,
					scope:
						'Baterías para vehículos eléctricos, baterías industriales recargables de más de 2 kWh y baterías para medios de transporte ligeros.',
					timeline:
						'El calendario depende de la categoría de batería y de la entrada en vigor de los actos delegados y de ejecución.',
					dataNeeds:
						'Declaración por modelo y planta (kg CO₂e/kWh). Después se aplican las clases de rendimiento y un umbral máximo para el ciclo de vida.'
				},
				{
					name: 'Diligencia debida respecto de las materias primas',
					article: 'Cap. VII (arts. 47–52), modificado por el Reglamento (UE) 2025/1561',
					articleNumber: 48,
					scope:
						'Operadores sujetos al umbral de volumen de negocios aplicable que introducen baterías en el mercado. Abarca el cobalto, el litio, el níquel y el grafito natural.',
					timeline:
						'El Reglamento (UE) 2025/1561 aplazó dos años su aplicación, hasta el 18 de agosto de 2027.',
					dataNeeds:
						'Trazabilidad de los suministros y cadena de custodia, gestión de riesgos sociales y ambientales, verificación y auditorías periódicas por un organismo notificado.'
				}
			],
			rule: 'Algunos plazos dependen de actos posteriores de la Comisión. El texto consolidado de agosto de 2026 fija el umbral de exención de diligencia debida en 40 millones de euros de volumen de negocios neto, teniendo en cuenta el grupo. La revisión propuesta para las pequeñas empresas de mediana capitalización no modifica por sí sola el umbral vigente.',
			result:
				'Un expediente por batería o lote permite cotejar los datos internos con los documentos de proveedores y operadores de tratamiento.'
		},
		recyclerSection: {
			id: 'maillon-recycleurs',
			navLabel: 'De la retirada al tratamiento',
			title: 'De la batería retirada al lote tratado',
			situation:
				'El taller identifica una batería por su número de serie. El transportista recoge varias en un palé. El reciclador pesa un lote. Para responder al productor que pregunta qué ha sido de su batería, hay que relacionar esas tres referencias.',
			actions: [
				'Para el productor: registramos el vehículo o la batería, aplicamos las reglas de asignación de cada país y seguimos el expediente hasta la venta del lote para segunda vida o la emisión del certificado de tratamiento.',
				'Para el reciclador: vinculamos las declaraciones de los poseedores o fabricantes con las recogidas, las listas de bultos, los documentos de seguimiento en Trackdéchets, los pesajes y los certificados.',
				'Entre ambos: las API, las notificaciones automáticas y los estados compartidos evitan volver a introducir datos y facilitan las declaraciones (art. 75), el seguimiento de la eficiencia de reciclado (art. 71) y el cierre del pasaporte (art. 77).'
			],
			data: [
				'Identificador de batería, VIN o BIN y datos de referencia',
				'Estado, diagnóstico, código de residuo y transporte ADR',
				'Peso en recepción y documento de seguimiento',
				'Destino de segunda vida o certificado de reciclado'
			],
			rule: 'El certificado de tratamiento documenta el destino del lote. Para acreditar el contenido reciclado de una batería nueva, el fabricante también debe documentar los materiales incorporados por modelo, planta y año.',
			result:
				'Desde el expediente de recogida, su equipo puede localizar el lote de segunda vida o el justificante de tratamiento. Estos dos proyectos muestran el recorrido desde el productor y desde el reciclador.',
			proofsLabel: 'Aplicaciones en uso en el sector',
			vehicles: {
				title: 'Cuando un camión, un autobús o una moto eléctrica llega al final de su vida útil',
				battery:
					'La batería de tracción de un camión o autobús eléctrico o híbrido es una batería para vehículos eléctricos. En una moto o un ciclomotor de categoría L, también lo es si pesa más de 25 kg; con 25 kg o menos, puede ser una batería para medios de transporte ligeros si cumple los demás criterios. En ambos casos, se exige pasaporte para las baterías introducidas en el mercado o puestas en servicio a partir del 18 de febrero de 2027.',
				treatment:
					'Desde el 1 de septiembre de 2031, las normas de recogida y tratamiento de vehículos al final de su vida útil se extienden a los camiones, autobuses y vehículos de categoría L incluidos en el reglamento. La instalación de tratamiento autorizada retira las baterías por separado y las almacena en una zona designada. Para seguir su destino, hay que vincular el vehículo recibido, cada batería retirada y el lote entregado al reciclador.'
			},
			proofs: [
				{
					label: 'Productor · RAP en 19 países',
					title:
						'Un fabricante de vehículos asigna un destino a cada batería y sigue su recorrido en Europa',
					text: 'Expediente único por batería, reglas de asignación, conexión con proveedores por API, venta de lotes de segunda vida y seguimiento hasta el certificado.',
					path: '/realisations/marketplace-baterias',
					cta: 'Ver el proyecto'
				},
				{
					label: 'Reciclador · Operaciones y RAP',
					title: 'Del taller a la planta: cómo sigue el reciclador cada batería',
					text: 'Declaraciones de poseedores, datos del fabricante, listas de bultos, seguimiento móvil de recogidas, Trackdéchets, pesajes y certificados de tratamiento.',
					path: '/realisations/plataforma-operaciones-reciclaje-baterias',
					cta: 'Ver el proyecto'
				}
			],
			sourcesTitle: 'Textos oficiales en EUR-Lex',
			sourcesNote:
				'Referencias jurídicas consultadas el 1 de diciembre de 2026. Su aplicación depende de la situación de cada organización.',
			sources: [
				{
					label: 'Reglamento (UE) 2023/1542 — texto consolidado a 13 de agosto de 2026',
					url: 'https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX:02023R1542-20260813',
					note: 'Productor (art. 3, punto 47), huella de carbono (7), contenido reciclado (8), proveedores de celdas y módulos (39), RAP (56), reciclado y declaraciones (71 y 75), pasaporte (77–78 y anexo XIII).'
				},
				{
					label: 'Reglamento (UE) 2025/1561, de 18 de julio de 2025',
					url: 'https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=OJ:L_202501561',
					note: 'Aplaza hasta el 18 de agosto de 2027 las obligaciones de diligencia debida (modificación del art. 48).'
				},
				{
					label: 'Reglamento (UE) 2026/1738, de 8 de julio de 2026',
					url: 'https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=OJ:L_202601738',
					note: 'Circularidad de los vehículos y gestión de los vehículos al final de su vida útil en relación con el Reglamento (UE) 2023/1542.'
				}
			]
		},
		modulesHeading: {
			eyebrow: 'Aplicaciones para las operaciones sobre el terreno',
			title: 'Cómo se traducen estas obligaciones en el trabajo diario'
		}
	},
	de: {
		metaTitle: 'Batteriebranche und Verordnung (EU) 2023/1542 | FDTI',
		metaDescription:
			'Welche Pflichten haben Erzeuger, Hersteller, Second-Life-Betriebe und Recycler? Wie unsere Anwendungen die Rücknahme und den weiteren Weg einer Batterie abbilden.',
		hero: {
			label: 'Batteriebranche · Verordnung (EU) 2023/1542',
			title: 'Eine Batterie über Betriebsgrenzen hinweg verfolgen',
			description:
				'Eine Werkstatt baut eine Batterie aus. Wer entscheidet, ob sie weiterverwendet werden kann? Woher weiß der Hersteller, dass sie behandelt wurde? Wir entwickeln Anwendungen, die den Werkstattbefund, die Rücknahmeentscheidung und den Wareneingang beim Recycler miteinander verbinden.',
			terms: [
				'Verordnung (EU) 2023/1542',
				'Batteriepass · 18. Feb. 2027',
				'Zweitnutzung und Recycling'
			]
		},
		producerSection: {
			id: 'producteur-rep',
			navLabel: 'Herstellerverantwortung',
			title: 'Wer trägt die erweiterte Herstellerverantwortung für Batterien?',
			situation:
				'Nach Artikel 3 und 56 muss das nicht der Zellhersteller sein. Entscheidend ist, wer die Batterie erstmals in einem Mitgliedstaat bereitstellt. Das gilt auch für Batterien in Fahrzeugen, leichten Verkehrsmitteln und Geräten.',
			cards: [
				{
					actor: 'Fahrzeug- und Gerätehersteller oder Importeur',
					role: 'Verantwortung für eingebaute Batterien',
					obligations:
						'Bei einem Neufahrzeug, E-Bike oder Gerät ist in der Regel das Unternehmen verantwortlich, das das fertige Produkt im jeweiligen Land erstmals bereitstellt. Es organisiert und finanziert die Sammlung und Behandlung von Altbatterien und dokumentiert deren Verbleib.'
				},
				{
					actor: 'Hersteller von Zellen, Modulen oder Batteriesätzen',
					role: 'Direktvertrieb und Zulieferung',
					obligations:
						'Wer stationäre Speicher, Industriebatterien oder Ersatzbatterien unter eigener Marke auf einem nationalen Markt bereitstellt, kann dort die Herstellerverantwortung tragen. Wer Zellen oder Module an einen Integrator liefert, muss nach Artikel 39 die für den Konformitätsnachweis erforderlichen Unterlagen kostenlos bereitstellen.'
				},
				{
					actor: 'Betrieb für Zweitnutzung oder Wiederaufarbeitung',
					role: 'Neue Verantwortung beim erneuten Inverkehrbringen',
					obligations:
						'Nach der Vorbereitung zur Wiederverwendung, einer Umnutzung oder Wiederaufarbeitung ist zu klären, wer die Batterie in welchem Land erneut in Verkehr bringt (Art. 38 und 56). Besteht Passpflicht, verweist der neue Batteriepass auf den ursprünglichen (Art. 77).'
				}
			],
			rule: 'Die erweiterte Herstellerverantwortung wird für jeden Mitgliedstaat einzeln bestimmt. Sie gilt auch im Fernabsatz unmittelbar an Endnutzer; in den Fällen des Artikels 56 Absatz 3 ist ein Bevollmächtigter zu benennen.',
			result:
				'Ein Betrieb kann einem Fahrzeughersteller Daten liefern und beim Verkauf von Ersatzbatterien selbst die Herstellerverantwortung tragen. Die Software muss diese Vorgänge unterscheiden.'
		},
		obligationsSection: {
			id: 'obligations-tracabilite',
			navLabel: 'Rückverfolgbarkeit (EU 2023/1542)',
			title: 'Vier Pflichten bestimmen, welche Daten Unternehmen brauchen',
			situation:
				'Neben der Sammlung und dem Recycling von Altbatterien verlangt die Verordnung belastbare Daten. Je nach Pflicht sind diese für ein Modell oder eine einzelne Batterie zu erheben, aufzubewahren und bereitzustellen.',
			columns: {
				obligation: 'Pflicht',
				scope: 'Betroffene Kategorien',
				timeline: 'Anwendungsbeginn',
				data: 'Daten und Nachweise'
			},
			items: [
				{
					name: 'Batteriepass',
					article: 'Art. 77–78, Anhang XIII',
					articleNumber: 77,
					scope:
						'Elektrofahrzeugbatterien, Industriebatterien über 2 kWh und Batterien für leichte Verkehrsmittel (LV-Batterien). Bei LV-Batterien bezieht sich die Gewichtsgrenze von 25 kg auf die Batterie.',
					timeline: '18. Februar 2027.',
					dataNeeds:
						'Elektronischer Datensatz je Batterie, abrufbar über QR-Code und eindeutige Kennung. Öffentlichkeit, Behörden, Reparaturbetriebe, Second-Life-Betriebe und Recycler haben unterschiedliche Zugriffsrechte.'
				},
				{
					name: 'Rezyklatgehalt',
					article: 'Art. 8',
					articleNumber: 8,
					scope:
						'Elektrofahrzeugbatterien, Industriebatterien über 2 kWh (außer solchen mit ausschließlich externem Speicher) und Starterbatterien: 2028/2031. LV-Batterien: 2033/2036.',
					timeline:
						'Für die ersten drei Kategorien gilt die Nachweispflicht ab dem 18. August 2028 oder 24 Monate nach Inkrafttreten des delegierten Rechtsakts, je nachdem, welcher Zeitpunkt später liegt. Ab 18. August 2031 gelten Mindestanteile: 16 % Kobalt, 85 % Blei, 6 % Lithium und 6 % Nickel.',
					dataNeeds:
						'Anteil von recyceltem Kobalt, Lithium und Nickel in den Aktivmaterialien und von recyceltem Blei in der Batterie, aufgeschlüsselt nach Modell, Jahr und Herstellungsbetrieb.'
				},
				{
					name: 'CO₂-Fußabdruck',
					article: 'Art. 7, Anhang II',
					articleNumber: 7,
					scope:
						'Elektrofahrzeugbatterien, wiederaufladbare Industriebatterien über 2 kWh und LV-Batterien.',
					timeline:
						'Die Fristen richten sich nach Batteriekategorie und Inkrafttreten der delegierten Rechtsakte und Durchführungsrechtsakte.',
					dataNeeds:
						'Erklärung je Modell und Herstellungsbetrieb (kg CO₂e/kWh), anschließend Einstufung in Leistungsklassen und Einhaltung eines Höchstwerts über den Lebenszyklus.'
				},
				{
					name: 'Sorgfaltspflichten für Rohstoffe',
					article: 'Kap. VII (Art. 47–52), geändert durch Verordnung (EU) 2025/1561',
					articleNumber: 48,
					scope:
						'Wirtschaftsakteure, die Batterien in Verkehr bringen und unter die maßgebliche Umsatzregelung fallen. Erfasst sind Kobalt, Lithium, Nickel und Naturgrafit.',
					timeline:
						'Die Verordnung (EU) 2025/1561 verschiebt den Beginn um zwei Jahre auf den 18. August 2027.',
					dataNeeds:
						'Rückverfolgbarkeit und Nachweise entlang der Lieferkette, Umgang mit sozialen und ökologischen Risiken sowie Überprüfung und regelmäßige Audits durch eine notifizierte Stelle.'
				}
			],
			rule: 'Einige Fristen hängen von weiteren Rechtsakten der Kommission ab. Die konsolidierte Fassung vom August 2026 nennt für die Ausnahme von den Sorgfaltspflichten 40 Mio. Euro Nettoumsatz unter Berücksichtigung der Gruppe. Der Änderungsvorschlag für kleine Midcap-Unternehmen ändert die geltende Schwelle nicht von sich aus.',
			result:
				'Eine Akte je Batterie oder Charge verbindet interne Stammdaten mit den Unterlagen von Lieferanten und Entsorgungspartnern.'
		},
		recyclerSection: {
			id: 'maillon-recycleurs',
			navLabel: 'Vom Ausbau zur Behandlung',
			title: 'Von der ausgebauten Batterie zur behandelten Charge',
			situation:
				'Die Werkstatt erfasst eine Seriennummer. Der Spediteur übernimmt mehrere Batterien auf einer Palette. Der Recycler wiegt eine Charge. Fragt der Hersteller nach dem Verbleib seiner Batterie, müssen sich diese drei Vorgänge einander zuordnen lassen.',
			actions: [
				'Beim Hersteller: Wir erfassen Fahrzeug oder Batterie, bilden die länderspezifischen Regeln für den weiteren Verbleib ab und verfolgen den Vorgang bis zum Verkauf eines Second-Life-Loses oder zum Behandlungsnachweis.',
				'Beim Recycler: Wir verknüpfen die Meldungen von Besitzern oder Herstellern mit Abholungen, Packlisten, Begleitscheinen in Trackdéchets, Eingangsverwiegungen und Nachweisen.',
				'An der Schnittstelle: APIs, automatische Benachrichtigungen und gemeinsame Statusangaben vermeiden Mehrfacheingaben. Sie liefern Daten für Meldungen (Art. 75), Recyclingeffizienz (Art. 71) und den Abschluss des Batteriepasses (Art. 77).'
			],
			data: [
				'Batteriekennung, VIN oder BIN und zugehörige Stammdaten',
				'Zustand, Diagnose, Abfallschlüssel und ADR-Transport',
				'Eingangsgewicht und Begleitschein',
				'Zuordnung zur Zweitnutzung oder Recyclingnachweis'
			],
			rule: 'Der Behandlungsnachweis dokumentiert den Verbleib der Charge. Um den Rezyklatgehalt einer neuen Batterie zu belegen, muss der Hersteller auch die eingesetzten Materialien nach Modell, Werk und Jahr dokumentieren.',
			result:
				'Über den Rücknahmevorgang findet Ihr Team das zugehörige Second-Life-Los oder den Behandlungsnachweis. Die beiden Projekte zeigen diesen Ablauf aus Sicht des Herstellers und des Recyclers.',
			proofsLabel: 'Anwendungen im laufenden Betrieb',
			vehicles: {
				title: 'Wenn ein Elektro-Lkw, ein Bus oder ein elektrisches Zweirad ausgedient hat',
				battery:
					'Die Antriebsbatterie eines Elektro- oder Hybrid-Lkw oder -Busses gilt als Elektrofahrzeugbatterie. Bei Motorrädern und Mopeds der Klasse L gilt das, wenn die Batterie mehr als 25 kg wiegt. Bis einschließlich 25 kg kann sie als LV-Batterie gelten, sofern die übrigen Kriterien erfüllt sind. Für beide Kategorien ist ein Batteriepass erforderlich, wenn die Batterie ab dem 18. Februar 2027 in Verkehr gebracht oder in Betrieb genommen wird.',
				treatment:
					'Ab dem 1. September 2031 gelten die Vorschriften zur Sammlung und Behandlung von Altfahrzeugen auch für die von der Verordnung erfassten Lkw, Busse und Fahrzeuge der Klasse L. Der zugelassene Behandlungsbetrieb entnimmt die Batterien separat und lagert sie in einem ausgewiesenen Bereich. Um ihren Verbleib nachzuvollziehen, muss sich jede ausgebaute Batterie dem angelieferten Fahrzeug und der Charge beim Recycler zuordnen lassen.'
			},
			proofs: [
				{
					label: 'Herstellerverantwortung · 19 Länder',
					title: 'Wie ein Fahrzeughersteller seine Batterien in Europa zuordnet und verfolgt',
					text: 'Eine Akte je Batterie, länderspezifische Regeln, Datenaustausch mit Dienstleistern, Second-Life-Marktplatz und Nachverfolgung bis zum Behandlungsnachweis.',
					path: '/realisations/marktplatz-fuer-second-life-batterien',
					cta: 'Zum Projekt'
				},
				{
					label: 'Recycler · Betrieb und Herstellerverantwortung',
					title: 'Wie ein Recycler Batterien von der Werkstatt bis zur Behandlungsanlage verfolgt',
					text: 'Besitzermeldungen, Übernahme von Herstellerdaten, Packlisten, mobile Abholerfassung, Anbindung an Trackdéchets, Verwiegung und Behandlungsnachweise.',
					path: '/realisations/betriebsplattform-batterierecycling',
					cta: 'Zum Projekt'
				}
			],
			sourcesTitle: 'Amtliche Texte auf EUR-Lex',
			sourcesNote:
				'Rechtsgrundlagen, geprüft am 1. Dezember 2026. Die Anwendung hängt von der konkreten Situation Ihres Unternehmens ab.',
			sources: [
				{
					label: 'Verordnung (EU) 2023/1542 — konsolidierte Fassung vom 13. August 2026',
					url: 'https://eur-lex.europa.eu/legal-content/DE/TXT/HTML/?uri=CELEX:02023R1542-20260813',
					note: 'Hersteller (Art. 3 Nr. 47), CO₂-Fußabdruck (7), Rezyklatgehalt (8), Zell- und Modullieferanten (39), erweiterte Herstellerverantwortung (56), Recycling und Meldungen (71 und 75), Batteriepass (77–78 und Anhang XIII).'
				},
				{
					label: 'Verordnung (EU) 2025/1561 vom 18. Juli 2025',
					url: 'https://eur-lex.europa.eu/legal-content/DE/TXT/HTML/?uri=OJ:L_202501561',
					note: 'Verschiebt den Beginn der Sorgfaltspflichten auf den 18. August 2027 (Änderung von Art. 48).'
				},
				{
					label: 'Verordnung (EU) 2026/1738 vom 8. Juli 2026',
					url: 'https://eur-lex.europa.eu/legal-content/DE/TXT/HTML/?uri=OJ:L_202601738',
					note: 'Kreislauffähigkeit von Fahrzeugen und Umgang mit Altfahrzeugen im Zusammenhang mit der Verordnung (EU) 2023/1542.'
				}
			]
		},
		modulesHeading: {
			eyebrow: 'Anwendungen für den Betrieb',
			title: 'Wie diese Pflichten in den Arbeitsabläufen vor Ort aussehen'
		}
	},
	it: {
		metaTitle: 'Filiera delle batterie e regolamento (UE) 2023/1542 | FDTI',
		metaDescription:
			'Gli obblighi di produttori, fabbricanti, operatori di seconda vita e riciclatori e le applicazioni che sviluppiamo per seguire le batterie lungo la filiera.',
		hero: {
			label: 'Filiera delle batterie · Regolamento (UE) 2023/1542',
			title: 'Seguire una batteria quando passa di mano',
			description:
				'Un’officina smonta una batteria. Chi decide se può essere utilizzata di nuovo? Come fa il produttore a sapere se è stata trattata? Sviluppiamo applicazioni che collegano la diagnosi in officina, la decisione sul ritiro e il ricevimento presso il riciclatore.',
			terms: [
				'Regolamento (UE) 2023/1542',
				'Passaporto della batteria · 18 feb. 2027',
				'Seconda vita e riciclaggio'
			]
		},
		producerSection: {
			id: 'producteur-rep',
			navLabel: 'Produttori e fabbricanti',
			title: 'A chi spetta la responsabilità estesa del produttore di batterie?',
			situation:
				'Secondo gli articoli 3 e 56, il produttore non coincide necessariamente con chi fabbrica le celle. Conta chi mette a disposizione la batteria per la prima volta in uno Stato membro, anche quando è incorporata in un veicolo, un mezzo di trasporto leggero o un apparecchio.',
			cards: [
				{
					actor: 'Costruttore o importatore di veicoli e apparecchiature',
					role: 'Responsabilità per le batterie incorporate',
					obligations:
						'Per un veicolo nuovo, una bicicletta elettrica o un apparecchio con batteria, la responsabilità spetta in genere a chi commercializza per primo il prodotto finito nel paese. Organizza e finanzia la raccolta e il trattamento dei rifiuti di batterie e ne documenta la destinazione.'
				},
				{
					actor: 'Fabbricante di celle, moduli o pacchi batteria',
					role: 'Vendita diretta e fornitura ai costruttori',
					obligations:
						'Può essere produttore quando immette batterie sul mercato nazionale, ad esempio per accumulo stazionario, uso industriale o ricambi a proprio marchio. Quando fornisce celle o moduli a un integratore, l’articolo 39 gli impone di trasmettere gratuitamente la documentazione necessaria per la conformità.'
				},
				{
					actor: 'Operatore di seconda vita o di rifabbricazione',
					role: 'Nuovo fabbricante e nuovo produttore',
					obligations:
						'Dopo la preparazione per il riutilizzo, il cambio di destinazione o la rifabbricazione, occorre identificare chi reimmette la batteria sul mercato e in quale paese (articoli 38 e 56). Se la batteria è soggetta al passaporto, quello nuovo rimanda all’originale (articolo 77).'
				}
			],
			rule: 'La responsabilità estesa del produttore si determina Stato per Stato. Vale anche per la vendita a distanza direttamente agli utilizzatori finali, con un rappresentante autorizzato nei casi previsti dall’articolo 56, paragrafo 3.',
			result:
				'La stessa impresa può fornire dati a un costruttore e assumere la responsabilità del produttore per i ricambi venduti direttamente. Gli strumenti di lavoro devono distinguere i due flussi.'
		},
		obligationsSection: {
			id: 'obligations-tracabilite',
			navLabel: 'Tracciabilità (UE 2023/1542)',
			title: 'Quattro obblighi che determinano quali dati conservare',
			situation:
				'Oltre alla raccolta e al riciclaggio a fine vita, il regolamento richiede dati verificabili da produrre, conservare e condividere. A seconda dell’obbligo, i dati riguardano il modello o la singola batteria.',
			columns: {
				obligation: 'Obbligo',
				scope: 'Categorie interessate',
				timeline: 'Decorrenza',
				data: 'Dati e documenti richiesti'
			},
			items: [
				{
					name: 'Passaporto della batteria',
					article: 'Artt. 77–78, allegato XIII',
					articleNumber: 77,
					scope:
						'Batterie per veicoli elettrici, batterie industriali di capacità superiore a 2 kWh e batterie per mezzi di trasporto leggeri. Per queste ultime il limite di 25 kg riguarda la batteria.',
					timeline: '18 febbraio 2027.',
					dataNeeds:
						'Registrazione elettronica individuale accessibile tramite codice QR e identificativo univoco. I diritti di accesso variano per pubblico, autorità, riparatori, operatori di seconda vita e riciclatori.'
				},
				{
					name: 'Contenuto riciclato',
					article: 'Art. 8',
					articleNumber: 8,
					scope:
						'Batterie per veicoli elettrici, industriali sopra i 2 kWh (escluse quelle con stoccaggio esclusivamente esterno) e per avviamento, illuminazione e accensione: 2028/2031. Per i mezzi di trasporto leggeri: 2033/2036.',
					timeline:
						'Per le prime tre categorie, documentazione dal 18 agosto 2028 o da 24 mesi dopo l’entrata in vigore dell’atto delegato, se successivi. Quote minime dal 18 agosto 2031: 16 % di cobalto, 85 % di piombo, 6 % di litio e 6 % di nichel.',
					dataNeeds:
						'Quota di cobalto, litio e nichel riciclati nei materiali attivi e di piombo riciclato nella batteria, documentata per modello, anno e stabilimento.'
				},
				{
					name: 'Impronta di carbonio',
					article: 'Art. 7, allegato II',
					articleNumber: 7,
					scope:
						'Batterie per veicoli elettrici, batterie industriali ricaricabili sopra i 2 kWh e batterie per mezzi di trasporto leggeri.',
					timeline:
						'Il calendario dipende dalla categoria e dall’entrata in vigore degli atti delegati e di esecuzione.',
					dataNeeds:
						'Dichiarazione per modello e stabilimento (kg CO₂e/kWh), poi indicazione della classe di prestazione e rispetto di una soglia massima lungo il ciclo di vita.'
				},
				{
					name: 'Dovere di diligenza per le materie prime',
					article: 'Capo VII (artt. 47–52), modificato dal regolamento (UE) 2025/1561',
					articleNumber: 48,
					scope:
						'Operatori che immettono batterie sul mercato e rientrano nella soglia di fatturato applicabile. Riguarda cobalto, litio, nichel e grafite naturale.',
					timeline:
						'Il regolamento (UE) 2025/1561 ha rinviato l’applicazione di due anni, al 18 agosto 2027.',
					dataNeeds:
						'Tracciabilità delle forniture e catena di custodia, gestione dei rischi sociali e ambientali, verifica e audit periodici da parte di un organismo notificato.'
				}
			],
			rule: 'Alcune scadenze dipendono da successivi atti della Commissione. Il testo consolidato di agosto 2026 fissa la soglia di esenzione dal dovere di diligenza a 40 milioni di euro di fatturato netto, tenendo conto del gruppo. La proposta di revisione per le piccole imprese a media capitalizzazione non modifica di per sé la soglia vigente.',
			result:
				'Un fascicolo per batteria o lotto permette di confrontare i dati interni con i documenti dei fornitori e degli operatori di fine vita.'
		},
		recyclerSection: {
			id: 'maillon-recycleurs',
			navLabel: 'Dallo smontaggio al trattamento',
			title: 'Dalla batteria smontata al lotto trattato',
			situation:
				'L’officina identifica una batteria dal numero di serie. Il trasportatore ritira più batterie su un pallet. Il riciclatore pesa un lotto. Per rispondere al produttore che chiede dove sia finita la sua batteria, occorre collegare questi tre riferimenti.',
			actions: [
				'Per il produttore: registriamo il veicolo o la batteria, applichiamo le regole di destinazione di ciascun paese e seguiamo il fascicolo fino alla vendita del lotto per la seconda vita o al certificato di trattamento.',
				'Per il riciclatore: colleghiamo le dichiarazioni dei detentori o dei costruttori ai ritiri, alle liste dei colli, ai documenti di tracciamento in Trackdéchets, alle pesate in ingresso e ai certificati.',
				'Tra i due operatori: API, notifiche automatiche e stati condivisi evitano di reinserire i dati e agevolano le dichiarazioni (art. 75), il monitoraggio dell’efficienza di riciclaggio (art. 71) e la chiusura del passaporto (art. 77).'
			],
			data: [
				'Identificativo della batteria, VIN o BIN e anagrafica',
				'Stato, diagnosi, codice rifiuto e trasporto ADR',
				'Peso in ingresso e documento di tracciamento',
				'Destinazione alla seconda vita o certificato di riciclaggio'
			],
			rule: 'Il certificato di trattamento documenta la destinazione del lotto. Per attestare il contenuto riciclato di una batteria nuova, il fabbricante deve documentare anche i materiali incorporati, per modello, stabilimento e anno.',
			result:
				'Dal fascicolo di ritiro, il vostro team può risalire al lotto destinato alla seconda vita o al documento di trattamento. I due progetti mostrano il percorso dal punto di vista del produttore e del riciclatore.',
			proofsLabel: 'Applicazioni in uso nella filiera',
			vehicles: {
				title: 'Quando un camion, un autobus o una moto elettrica arriva a fine vita',
				battery:
					'La batteria di trazione di un camion o di un autobus elettrico o ibrido è una batteria per veicoli elettrici. Su una moto o un ciclomotore di categoria L rientra in questa categoria se pesa più di 25 kg; fino a 25 kg inclusi può essere una batteria per mezzi di trasporto leggeri, se soddisfa gli altri criteri. In entrambi i casi il passaporto è richiesto per le batterie immesse sul mercato o messe in servizio dal 18 febbraio 2027.',
				treatment:
					'Dal 1º settembre 2031 le norme sulla raccolta e sul trattamento dei veicoli fuori uso si estendono a camion, autobus e veicoli di categoria L che rientrano nel regolamento. L’impianto di trattamento autorizzato rimuove separatamente le batterie e le conserva in un’area dedicata. Per seguirne la destinazione occorre collegare il veicolo ricevuto, ogni batteria rimossa e il lotto consegnato al riciclatore.'
			},
			proofs: [
				{
					label: 'Responsabilità del produttore · 19 paesi',
					title:
						'Come un costruttore assegna una destinazione a ogni batteria e ne segue il percorso in Europa',
					text: 'Fascicolo unico per batteria, regole di destinazione, scambio dati con i fornitori tramite API, mercato di seconda vita e tracciamento fino al certificato.',
					path: '/realisations/marketplace-batterie-seconda-vita',
					cta: 'Scopri il progetto'
				},
				{
					label: 'Riciclatore · Operazioni e responsabilità del produttore',
					title: 'Dall’officina all’impianto: come il riciclatore segue ogni batteria',
					text: 'Dichiarazioni dei detentori, dati dei costruttori, liste dei colli, gestione mobile dei ritiri, collegamento a Trackdéchets, pesate e certificati di trattamento.',
					path: '/realisations/piattaforma-riciclo-batterie',
					cta: 'Scopri il progetto'
				}
			],
			sourcesTitle: 'Testi ufficiali su EUR-Lex',
			sourcesNote:
				'Riferimenti normativi consultati il 1º dicembre 2026. L’applicazione dipende dalla situazione della singola organizzazione.',
			sources: [
				{
					label: 'Regolamento (UE) 2023/1542 — testo consolidato al 13 agosto 2026',
					url: 'https://eur-lex.europa.eu/legal-content/IT/TXT/HTML/?uri=CELEX:02023R1542-20260813',
					note: 'Produttore (art. 3, punto 47), impronta di carbonio (7), contenuto riciclato (8), fornitori di celle e moduli (39), responsabilità estesa (56), riciclaggio e comunicazioni (71 e 75), passaporto (77–78 e allegato XIII).'
				},
				{
					label: 'Regolamento (UE) 2025/1561 del 18 luglio 2025',
					url: 'https://eur-lex.europa.eu/legal-content/IT/TXT/HTML/?uri=OJ:L_202501561',
					note: 'Rinvia al 18 agosto 2027 gli obblighi relativi al dovere di diligenza (modifica dell’art. 48).'
				},
				{
					label: 'Regolamento (UE) 2026/1738 dell’8 luglio 2026',
					url: 'https://eur-lex.europa.eu/legal-content/IT/TXT/HTML/?uri=OJ:L_202601738',
					note: 'Circolarità dei veicoli e gestione dei veicoli fuori uso in relazione al regolamento (UE) 2023/1542.'
				}
			]
		},
		modulesHeading: {
			eyebrow: 'Applicazioni per le operazioni sul campo',
			title: 'Come si traducono questi obblighi nel lavoro quotidiano'
		}
	}
};
