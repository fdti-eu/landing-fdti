import type { Lang } from '#lib/data.ts';

export const expertiseIds = [
	'applications-web',
	'api-integrations',
	'data-pilotage',
	'ia-documentaire',
	'automatisation-processus',
	'agents-copilotes-ia',
	'infrastructure-exploitation'
] as const;
export type ExpertiseId = (typeof expertiseIds)[number];

export const isExpertiseId = (value: string): value is ExpertiseId =>
	(expertiseIds as readonly string[]).includes(value);

export const expertisePath = (id: ExpertiseId) => `/expertises/${id}`;

export const expertiseLabels: Record<Lang, Record<ExpertiseId, string>> = {
	fr: {
		'applications-web': 'Applications métier',
		'api-integrations': 'API & intégrations',
		'data-pilotage': 'Data & pilotage',
		'ia-documentaire': 'IA documentaire',
		'automatisation-processus': 'Automatisation de processus',
		'agents-copilotes-ia': 'Agents & copilotes IA',
		'infrastructure-exploitation': 'Infrastructure & exploitation'
	},
	en: {
		'applications-web': 'Business applications',
		'api-integrations': 'APIs & integrations',
		'data-pilotage': 'Data & analytics',
		'ia-documentaire': 'Document AI',
		'automatisation-processus': 'Process automation',
		'agents-copilotes-ia': 'AI agents & copilots',
		'infrastructure-exploitation': 'Infrastructure & operations'
	},
	es: {
		'applications-web': 'Aplicaciones empresariales',
		'api-integrations': 'API e integraciones',
		'data-pilotage': 'Datos y analítica',
		'ia-documentaire': 'IA documental',
		'automatisation-processus': 'Automatización de procesos',
		'agents-copilotes-ia': 'Agentes y copilotos de IA',
		'infrastructure-exploitation': 'Infraestructura y operaciones'
	},
	de: {
		'applications-web': 'Fachanwendungen',
		'api-integrations': 'APIs & Integrationen',
		'data-pilotage': 'Daten & Analytik',
		'ia-documentaire': 'Dokumenten-KI',
		'automatisation-processus': 'Prozessautomatisierung',
		'agents-copilotes-ia': 'KI-Agenten & Copiloten',
		'infrastructure-exploitation': 'Infrastruktur & Betrieb'
	},
	it: {
		'applications-web': 'Applicazioni aziendali',
		'api-integrations': 'API e integrazioni',
		'data-pilotage': 'Dati e analisi',
		'ia-documentaire': 'IA documentale',
		'automatisation-processus': 'Automazione dei processi',
		'agents-copilotes-ia': 'Agenti e copiloti IA',
		'infrastructure-exploitation': 'Infrastruttura e gestione operativa'
	}
};

type ExpertiseCard = { need: string; deliverables: string[] };
type ExpertiseHubContent = {
	label: string;
	all: string;
	metaTitle: string;
	title: string;
	description: string;
	intro: string;
	deliverables: string;
	pageLink: string;
	sectorsTitle: string;
	sectorsText: string;
	sectorsLink: string;
	ctaText: string;
	cards: Record<ExpertiseId, ExpertiseCard>;
};

export const expertiseHub: Record<Lang, ExpertiseHubContent> = {
	fr: {
		label: 'Expertises',
		all: 'Toutes nos expertises',
		metaTitle: 'Expertises : applications, data, IA, automatisation et infrastructure | FDTI',
		title: 'Du besoin métier au logiciel en production.',
		description:
			'Applications métier, API, data, IA documentaire, automatisation, agents et copilotes IA, infrastructure : FDTI conçoit et exploite des logiciels sur mesure, dans le cloud ou sur vos serveurs.',
		intro:
			'Vous connaissez votre métier. Nous confrontons vos besoins aux possibilités techniques pour construire une réponse adaptée : un outil à créer, des systèmes à connecter, des données à exploiter ou un processus à automatiser.',
		deliverables: 'Ce que nous construisons',
		pageLink: 'Voir l’expertise',
		sectorsTitle: 'Ces expertises, appliquées à nos filières.',
		sectorsText:
			'Économie circulaire, automobile, batteries, emballages et justice : les acteurs, les flux et les contraintes propres à chaque filière.',
		sectorsLink: 'Explorer nos filières',
		ctaText:
			'Partons d’un processus réel, de vos utilisateurs et des outils déjà en place pour définir le premier périmètre utile.',
		cards: {
			'applications-web': {
				need: 'Vos équipes et partenaires jonglent entre fichiers, emails et outils qui ne suivent pas votre manière de travailler.',
				deliverables: [
					'Applications métier, portails clients et partenaires, back-offices.',
					'Gestion de dossiers, droits d’accès et parcours multi-acteurs.',
					'Marketplaces et interfaces connectées aux opérations.'
				]
			},
			'api-integrations': {
				need: 'Une même information est ressaisie dans plusieurs systèmes, ou vos partenaires ont besoin d’accéder à vos services.',
				deliverables: [
					'API métier et interfaces sécurisées pour vos partenaires.',
					'Connexions ERP, CRM, logiciels métier et services tiers.',
					'Synchronisation, échanges événementiels et suivi des erreurs.'
				]
			},
			'data-pilotage': {
				need: 'Vos données sont dispersées et vos équipes passent plus de temps à les préparer qu’à les utiliser.',
				deliverables: [
					'Collecte, pipelines et entrepôts de données.',
					'Transformation, contrôles de qualité et modèles d’analyse.',
					'Dashboards métier, reporting et suivi d’indicateurs.'
				]
			},
			'ia-documentaire': {
				need: 'Des informations utiles restent enfermées dans des documents, des textes et des dossiers difficiles à rapprocher.',
				deliverables: [
					'Référentiel documentaire, classification et rapprochement des pièces.',
					'Contrôle documentaire et cohérence entre documents et données.',
					'Traçabilité documentaire, sources consultables et validation humaine.'
				]
			},
			'automatisation-processus': {
				need: 'Un processus exige encore des relances, des contrôles et des transferts manuels entre plusieurs outils.',
				deliverables: [
					'Workflows, règles métier et validations orchestrées.',
					'Notifications, relances et génération de documents.',
					'Traçabilité des actions, traitement des exceptions et reprise humaine.'
				]
			},
			'agents-copilotes-ia': {
				need: 'Vos équipes passent du temps à lire, chercher et préparer avant de pouvoir décider ou agir.',
				deliverables: [
					'Copilotes qui recherchent, synthétisent et préparent les dossiers.',
					'Agents IA utilisant des outils et des données dans un périmètre défini.',
					'Évaluation sur vos dossiers, journalisation et validation humaine.'
				]
			},
			'infrastructure-exploitation': {
				need: 'Votre application doit être déployée, suivie et maintenue dans un environnement maîtrisé.',
				deliverables: [
					'Environnements cloud, serveurs dédiés et déploiements on-premise.',
					'CI/CD, configuration des services et gestion des accès.',
					'Supervision, sauvegardes, mises à jour et procédures de reprise.'
				]
			}
		}
	},
	en: {
		label: 'Expertise',
		all: 'All our expertise',
		metaTitle: 'Expertise: applications, data, AI, automation and infrastructure | FDTI',
		title: 'From a business need to software in production.',
		description:
			'Business applications, APIs, data, document AI, automation, AI agents and copilots, infrastructure: FDTI builds and operates custom software in the cloud or on your servers.',
		intro:
			'You know your business. We weigh your needs against what is technically possible to build a response that fits: a tool to create, systems to connect, data to use or a process to automate.',
		deliverables: 'What we build',
		pageLink: 'See this expertise',
		sectorsTitle: 'This expertise, applied to our sectors.',
		sectorsText:
			'Circular economy, automotive, batteries, packaging and justice: the stakeholders, flows and constraints of each sector.',
		sectorsLink: 'Explore our sectors',
		ctaText:
			'Start with a real process, your users and existing tools to define a useful first scope.',
		cards: {
			'applications-web': {
				need: 'Your teams and partners juggle spreadsheets, emails and tools that do not fit the way you work.',
				deliverables: [
					'Business applications, customer and partner portals, back offices.',
					'Case management, access rights and multi-party workflows.',
					'Marketplaces and interfaces connected to operations.'
				]
			},
			'api-integrations': {
				need: 'The same information is entered into multiple systems, or partners need access to your services.',
				deliverables: [
					'Business APIs and secure partner interfaces.',
					'ERP, CRM, business software and third-party integrations.',
					'Synchronization, event-driven exchanges and error tracking.'
				]
			},
			'data-pilotage': {
				need: 'Your data is scattered and your teams spend more time preparing it than using it.',
				deliverables: [
					'Data collection, pipelines and warehouses.',
					'Transformation, quality checks and analytical models.',
					'Business dashboards, reporting and indicator tracking.'
				]
			},
			'ia-documentaire': {
				need: 'Useful information is locked in documents, text and cases that are difficult to reconcile.',
				deliverables: [
					'Document extraction, classification and reconciliation.',
					'Corpus search and results linked to their sources.',
					'Result checks and human validation.'
				]
			},
			'automatisation-processus': {
				need: 'A process still requires manual reminders, checks and transfers between tools.',
				deliverables: [
					'Orchestrated workflows, business rules and approvals.',
					'Notifications, reminders and document generation.',
					'Action traceability, exception handling and human takeover.'
				]
			},
			'agents-copilotes-ia': {
				need: 'Your teams spend time reading, searching and preparing before they can decide or act.',
				deliverables: [
					'Copilots that search, summarize and prepare case files.',
					'AI agents using tools and data within a defined scope.',
					'Evaluation on your own cases, logging and human approval.'
				]
			},
			'infrastructure-exploitation': {
				need: 'Your application needs to be deployed, monitored and maintained in a controlled environment.',
				deliverables: [
					'Cloud environments, dedicated servers and on-premises deployments.',
					'CI/CD, service configuration and access management.',
					'Monitoring, backups, updates and recovery procedures.'
				]
			}
		}
	},
	es: {
		label: 'Especialidades',
		all: 'Todas nuestras especialidades',
		metaTitle: 'Especialidades: aplicaciones, datos, IA, automatización e infraestructura | FDTI',
		title: 'De la necesidad de negocio al software en producción.',
		description:
			'Aplicaciones empresariales, API, datos, IA documental, automatización, agentes y copilotos de IA, infraestructura: FDTI desarrolla y opera software a medida en la nube o en sus servidores.',
		intro:
			'Usted conoce su negocio. Contrastamos sus necesidades con las posibilidades técnicas para construir una respuesta adecuada: crear una herramienta, conectar sistemas, aprovechar los datos o automatizar un proceso.',
		deliverables: 'Lo que construimos',
		pageLink: 'Ver la especialidad',
		sectorsTitle: 'Estas especialidades, aplicadas a nuestros sectores.',
		sectorsText:
			'Economía circular, automoción, baterías, envases y justicia: los actores, los flujos y los requisitos propios de cada sector.',
		sectorsLink: 'Explorar nuestros sectores',
		ctaText:
			'Partamos de un proceso real, sus usuarios y sus herramientas para definir un primer alcance útil.',
		cards: {
			'applications-web': {
				need: 'Sus equipos y socios alternan entre archivos, correos y herramientas que no se adaptan a su trabajo.',
				deliverables: [
					'Aplicaciones empresariales, portales de clientes y socios, back offices.',
					'Gestión de expedientes, permisos y procesos con múltiples actores.',
					'Marketplaces e interfaces conectadas a las operaciones.'
				]
			},
			'api-integrations': {
				need: 'Los mismos datos se introducen en varios sistemas o sus socios necesitan acceder a sus servicios.',
				deliverables: [
					'API empresariales e interfaces seguras para socios.',
					'Conexiones con ERP, CRM, aplicaciones y servicios de terceros.',
					'Sincronización, intercambios por eventos y seguimiento de errores.'
				]
			},
			'data-pilotage': {
				need: 'Los datos están dispersos y sus equipos dedican más tiempo a prepararlos que a utilizarlos.',
				deliverables: [
					'Recopilación, pipelines y almacenes de datos.',
					'Transformación, controles de calidad y modelos analíticos.',
					'Dashboards, reporting y seguimiento de indicadores.'
				]
			},
			'ia-documentaire': {
				need: 'La información útil queda atrapada en documentos, textos y expedientes difíciles de conciliar.',
				deliverables: [
					'Extracción, clasificación y conciliación documental.',
					'Búsqueda en corpus y resultados vinculados a sus fuentes.',
					'Controles de resultados y validación humana.'
				]
			},
			'automatisation-processus': {
				need: 'Un proceso aún requiere recordatorios, controles y transferencias manuales entre herramientas.',
				deliverables: [
					'Flujos, reglas de negocio y validaciones orquestadas.',
					'Notificaciones, recordatorios y generación de documentos.',
					'Trazabilidad de acciones, gestión de excepciones e intervención humana.'
				]
			},
			'agents-copilotes-ia': {
				need: 'Sus equipos dedican tiempo a leer, buscar y preparar antes de poder decidir o actuar.',
				deliverables: [
					'Copilotos que buscan, resumen y preparan los expedientes.',
					'Agentes de IA con herramientas y datos dentro de un alcance definido.',
					'Evaluación con sus propios casos, registro de acciones y validación humana.'
				]
			},
			'infrastructure-exploitation': {
				need: 'Su aplicación debe desplegarse, supervisarse y mantenerse en un entorno controlado.',
				deliverables: [
					'Entornos cloud, servidores dedicados y despliegues on-premise.',
					'CI/CD, configuración de servicios y gestión de accesos.',
					'Supervisión, copias de seguridad, actualizaciones y recuperación.'
				]
			}
		}
	},
	de: {
		label: 'Kompetenzen',
		all: 'Alle Kompetenzen',
		metaTitle: 'Kompetenzen: Anwendungen, Daten, KI, Automatisierung und Infrastruktur | FDTI',
		title: 'Vom Geschäftsbedarf zur Software im Betrieb.',
		description:
			'Fachanwendungen, APIs, Daten, Dokumenten-KI, Automatisierung, KI-Agenten und Copiloten, Infrastruktur: FDTI entwickelt und betreibt individuelle Software in der Cloud oder auf Ihren Servern.',
		intro:
			'Sie kennen Ihr Geschäft. Wir gleichen Ihre Anforderungen mit den technischen Möglichkeiten ab und entwickeln daraus eine passende Lösung: ein Werkzeug entwickeln, Systeme verbinden, Daten nutzen oder Prozesse automatisieren.',
		deliverables: 'Was wir entwickeln',
		pageLink: 'Zur Kompetenz',
		sectorsTitle: 'Diese Kompetenzen in unseren Branchen.',
		sectorsText:
			'Kreislaufwirtschaft, Automobil, Batterien, Verpackungen und Justiz: die Akteure, Abläufe und Anforderungen jeder Branche.',
		sectorsLink: 'Unsere Branchen entdecken',
		ctaText:
			'Ausgangspunkt sind ein realer Prozess, Ihre Nutzer und vorhandene Werkzeuge, um einen sinnvollen ersten Umfang festzulegen.',
		cards: {
			'applications-web': {
				need: 'Ihre Teams und Partner wechseln zwischen Dateien, E-Mails und Werkzeugen, die nicht zu ihren Abläufen passen.',
				deliverables: [
					'Fachanwendungen, Kunden- und Partnerportale, Backoffices.',
					'Fallbearbeitung, Zugriffsrechte und organisationsübergreifende Abläufe.',
					'Marktplätze und Schnittstellen für operative Prozesse.'
				]
			},
			'api-integrations': {
				need: 'Informationen werden mehrfach eingegeben oder Partner benötigen Zugriff auf Ihre Dienste.',
				deliverables: [
					'Fachliche APIs und sichere Partnerschnittstellen.',
					'Anbindung von ERP, CRM, Fachsoftware und externen Diensten.',
					'Synchronisierung, ereignisbasierter Austausch und Fehlerüberwachung.'
				]
			},
			'data-pilotage': {
				need: 'Ihre Daten sind verteilt und ihre Aufbereitung kostet mehr Zeit als ihre Nutzung.',
				deliverables: [
					'Datenerfassung, Pipelines und Data Warehouses.',
					'Transformation, Qualitätskontrollen und Analysemodelle.',
					'Fachliche Dashboards, Berichte und Kennzahlen.'
				]
			},
			'ia-documentaire': {
				need: 'Wichtige Informationen stecken in Dokumenten, Texten und schwer abzugleichenden Akten.',
				deliverables: [
					'Extraktion, Klassifizierung und Abgleich von Dokumenten.',
					'Suche in Dokumentbeständen mit Quellenbezug.',
					'Ergebniskontrollen und menschliche Freigabe.'
				]
			},
			'automatisation-processus': {
				need: 'Ein Prozess erfordert weiterhin manuelle Erinnerungen, Kontrollen und Übergaben zwischen Werkzeugen.',
				deliverables: [
					'Orchestrierte Workflows, Geschäftsregeln und Freigaben.',
					'Benachrichtigungen, Erinnerungen und Dokumentenerstellung.',
					'Nachvollziehbare Aktionen, Ausnahmebehandlung und menschliche Übernahme.'
				]
			},
			'agents-copilotes-ia': {
				need: 'Ihre Teams lesen, suchen und bereiten vor, bevor sie entscheiden oder handeln können.',
				deliverables: [
					'Copiloten, die suchen, zusammenfassen und Akten vorbereiten.',
					'KI-Agenten mit Werkzeugen und Daten in einem definierten Rahmen.',
					'Bewertung an Ihren eigenen Fällen, Protokollierung und menschliche Freigabe.'
				]
			},
			'infrastructure-exploitation': {
				need: 'Ihre Anwendung muss in einer kontrollierten Umgebung bereitgestellt, überwacht und gewartet werden.',
				deliverables: [
					'Cloud-Umgebungen, dedizierte Server und On-Premises-Bereitstellung.',
					'CI/CD, Dienstkonfiguration und Zugriffsverwaltung.',
					'Überwachung, Backups, Updates und Wiederherstellungsverfahren.'
				]
			}
		}
	},
	it: {
		label: 'Competenze',
		all: 'Tutte le competenze',
		metaTitle: 'Competenze: applicazioni, dati, IA, automazione e infrastruttura | FDTI',
		title: 'Dall’esigenza aziendale al software in produzione.',
		description:
			'Applicazioni aziendali, API, dati, IA documentale, automazione, agenti e copiloti IA, infrastruttura: FDTI sviluppa e gestisce software su misura nel cloud o sui vostri server.',
		intro:
			'Conoscete il vostro mestiere. Confrontiamo le vostre esigenze con le possibilità tecniche per costruire una risposta adatta: creare uno strumento, collegare sistemi, utilizzare i dati o automatizzare un processo.',
		deliverables: 'Cosa realizziamo',
		pageLink: 'Vedere la competenza',
		sectorsTitle: 'Queste competenze, applicate ai nostri settori.',
		sectorsText:
			'Economia circolare, automotive, batterie, imballaggi e giustizia: gli attori, i flussi e i requisiti propri di ogni settore.',
		sectorsLink: 'Esplorare i nostri settori',
		ctaText:
			'Partiamo da un processo reale, dai vostri utenti e dagli strumenti esistenti per definire un primo perimetro utile.',
		cards: {
			'applications-web': {
				need: 'Team e partner alternano file, email e strumenti che non seguono il vostro modo di lavorare.',
				deliverables: [
					'Applicazioni aziendali, portali clienti e partner, back office.',
					'Gestione delle pratiche, permessi e flussi multi-attore.',
					'Marketplace e interfacce collegate alle operazioni.'
				]
			},
			'api-integrations': {
				need: 'Le stesse informazioni vengono reinserite in più sistemi, oppure i partner devono accedere ai vostri servizi.',
				deliverables: [
					'API aziendali e interfacce sicure per i partner.',
					'Collegamenti a ERP, CRM, software aziendali e servizi esterni.',
					'Sincronizzazione, scambi a eventi e monitoraggio degli errori.'
				]
			},
			'data-pilotage': {
				need: 'I dati sono dispersi e i team dedicano più tempo a prepararli che a utilizzarli.',
				deliverables: [
					'Raccolta, pipeline e data warehouse.',
					'Trasformazione, controlli di qualità e modelli analitici.',
					'Dashboard aziendali, reporting e monitoraggio degli indicatori.'
				]
			},
			'ia-documentaire': {
				need: 'Informazioni utili restano nei documenti, nei testi e nelle pratiche difficili da riconciliare.',
				deliverables: [
					'Estrazione, classificazione e riconciliazione documentale.',
					'Ricerca nei corpus e risultati collegati alle fonti.',
					'Controllo dei risultati e validazione umana.'
				]
			},
			'automatisation-processus': {
				need: 'Un processo richiede ancora solleciti, controlli e trasferimenti manuali tra strumenti.',
				deliverables: [
					'Workflow, regole aziendali e approvazioni orchestrate.',
					'Notifiche, solleciti e generazione di documenti.',
					'Tracciabilità delle azioni, gestione delle eccezioni e intervento umano.'
				]
			},
			'agents-copilotes-ia': {
				need: 'I vostri team dedicano tempo a leggere, cercare e preparare prima di poter decidere o agire.',
				deliverables: [
					'Copiloti che cercano, sintetizzano e preparano le pratiche.',
					'Agenti IA con strumenti e dati entro un perimetro definito.',
					'Valutazione sui vostri casi, registrazione delle azioni e validazione umana.'
				]
			},
			'infrastructure-exploitation': {
				need: 'La vostra applicazione deve essere distribuita, monitorata e mantenuta in un ambiente controllato.',
				deliverables: [
					'Ambienti cloud, server dedicati e distribuzioni on-premise.',
					'CI/CD, configurazione dei servizi e gestione degli accessi.',
					'Monitoraggio, backup, aggiornamenti e procedure di ripristino.'
				]
			}
		}
	}
};
