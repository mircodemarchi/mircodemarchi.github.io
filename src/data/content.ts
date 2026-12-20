// ============================================================
// Contenuti del sito — Mirco De Marchi
// Dati bilingue (italiano / inglese). La versione inglese
// si basa su doc/cv_en.tex, adattata ai dati attuali del sito.
// ============================================================

export type Locale = 'it' | 'en';

export type SocialIcon = 'mail' | 'github' | 'linkedin' | 'telegram' | 'scholar' | 'orcid';

export interface Social {
  label: string;
  href: string;
  handle: string;
  icon: SocialIcon;
}

/**
 * Wraps the names of the institutions/companies worked with in anchor tags.
 * NOTE: "Digital Restaurant" is intentionally NOT linked.
 */
export function linkify(text: string): string {
  const links: Array<[RegExp, string]> = [
    [/(ADI Labss?|ADILabs?)/g, 'https://www.adilabs.it'],
    [/EDALab/g, 'https://www.edalab.it'],
    [/(University of Verona|Universit\u00e0 di Verona|Universit\u00e0 de Verona)/g, 'https://www.univr.it'],
    [/(Progetto Scoperta \(TANDEM\)|Scoperta Project \(TANDEM\))/g, 'https://tandem.univr.it'],
  ];
  return links.reduce((acc, [pattern, url]) => {
    return acc.replace(pattern, (match) => `<a href="${url}" target="_blank" rel="noopener noreferrer" class="link-underline">${match}</a>`);
  }, text);
}

export const socials: Social[] = [
  { label: 'Email', href: 'mailto:info@mircodemarchi.com', handle: 'info@mircodemarchi.com', icon: 'mail' },
  { label: 'GitHub', href: 'https://github.com/mircodemarchi', handle: '@mircodemarchi', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mirco-de-marchi-03677a184/', handle: 'in/mirco-de-marchi', icon: 'linkedin' },
  { label: 'Telegram', href: 'https://t.me/mircodemarchi', handle: '@mircodemarchi', icon: 'telegram' },
  { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=JsdVJ-YAAAAJ&hl=it', handle: 'Google Scholar', icon: 'scholar' },
  { label: 'ORCID', href: 'https://orcid.org/0000-0003-2731-2816', handle: '0000-0003-2731-2816', icon: 'orcid' },
];

export interface Stat {
  value: string;
  label: string;
}

export type TimelineTag = 'academia' | 'industry' | 'roots';

export interface TimelineItem {
  period: string;
  title: string;
  place: string;
  tag: TimelineTag;
  tagLabel: string;
  text: string;
}

export type ResearchIcon = 'sensor' | 'heart' | 'shield' | 'chip';

export interface ResearchArea {
  icon: ResearchIcon;
  title: string;
  text: string;
}

export type PublicationKind = 'conference' | 'journal' | 'thesis';

export interface Publication {
  authors: string;
  title: string;
  venue: string;
  year: number;
  kind: PublicationKind;
  kindLabel: string;
  link?: string;
  firstAuthor?: boolean;
}

export interface ExperienceItem {
  period: string;
  role: string;
  place: string;
  supervisor?: string;
  details: string[];
}

export interface TeachingItem {
  period: string;
  course: string;
  place: string;
  note?: string;
}

export interface Job {
  period: string;
  role: string;
  place: string;
  details: string[];
  current?: boolean;
}

export interface Degree {
  period: string;
  degree: string;
  place: string;
  note: string;
  link?: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface SiteContent {
  stats: Stat[];
  timeline: TimelineItem[];
  researchAreas: ResearchArea[];
  publications: Publication[];
  researchExperience: ExperienceItem[];
  teaching: TeachingItem[];
  professionalExperience: Job[];
  education: Degree[];
  skillGroups: SkillGroup[];
  tools: string[];
  marqueeItems: string[];
}

// ============================================================
// ITALIANO
// ============================================================

export const it: SiteContent = {
  stats: [
    { value: '2', label: 'prodotti SaaS con IA in produzione' },
    { value: '90%', label: 'dei casi risolti dal modello locale, senza API' },
    { value: '182', label: 'citazioni di 11 pubblicazioni internazionali' },
    { value: '7', label: 'persone nel team che guido' },
  ],

  timeline: [
    { period: '2016', title: 'Diploma di Maturità Scientifica', place: 'IIS Carlo Anti, Villafranca di Verona', tag: 'roots', tagLabel: 'Radici', text: '100/100. Le basi: matematica, fisica e la curiosità per i computer.' },
    { period: '2016 – 2019', title: 'Laurea Triennale in Informatica', place: 'Università di Verona', tag: 'academia', tagLabel: 'Accademia', text: '110/110 con lode. Tesi sul kernel Linux: la gestione della memoria.' },
    { period: '2019 – 2021', title: 'Laurea Magistrale in Computer Engineering for Robotics and Smart Industries', place: 'Università di Verona', tag: 'academia', tagLabel: 'Accademia', text: '110/110 con lode (GPA 29,1/30). Tesi sui protocolli di comunicazione ROS CPU-iGPU.' },
    { period: '2019 – 2021', title: 'Le prime collaborazioni con le aziende', place: 'EDALab · Digital Restaurant', tag: 'industry', tagLabel: 'Azienda', text: 'Firmware embedded per l\u2019IoT (BOXIO) e riconoscimento vocale per la ristorazione: la ricerca incontra il prodotto.' },
    { period: '2022 – 2025', title: 'Dottorato in Informatica', place: 'Università di Verona · DIMI', tag: 'academia', tagLabel: 'Accademia', text: 'Argomento di ricerca: Intelligenza Artificiale. Analisi del movimento umano multi-modale per l\u2019edge computing: sensori IMU, stima della posa, telemedicina e sicurezza industriale.' },
    { period: '2024', title: 'Visiting Student', place: 'University of Waterloo, Canada', tag: 'academia', tagLabel: 'Accademia', text: 'Sei mesi a ottimizzare reti neurali convoluzionali su dispositivi embedded dotati di GPU.' },
    { period: 'febbraio 2025', title: 'Project Manager', place: 'ADI Labs · Verona', tag: 'industry', tagLabel: 'Azienda', text: 'Guido un team di 7 persone che ha portato in produzione due prodotti SaaS con IA: Sappylo e Nyxo.' },
  ],

  researchAreas: [
    { icon: 'sensor', title: 'Fusione di sensori', text: 'Stima della posa umana multi-persona: sensori IMU indossabili e telecamere, per identificare e tracciare con precisione.' },
    { icon: 'heart', title: 'Telemedicina', text: 'Piattaforma privacy-preserving per la stima 3D della posa nelle case dei pazienti, con rilevazione delle cadute.' },
    { icon: 'shield', title: 'Sicurezza Industriale', text: 'Rilevazioni multi-persona e multi-vista per l\u2019Industria 4.0: previsione della posa, collisioni uomo-macchina, zone di pericolo.' },
    { icon: 'chip', title: 'Ottimizzazione per l\u2019edge', text: 'Pruning, quantizzazione e protocolli ROS/CPU-iGPU zero-copy per l\u2019inferenza su dispositivi a basso consumo.' },
  ],

  publications: [
    {
      authors: 'Mirco De Marchi',
      title: 'On the Multi-Modal Human Motion Analysis for Edge Computing',
      venue: 'Università di Verona, Dipartimento di Ingegneria per la Medicina d\u2019Innovazione',
      year: 2025,
      kind: 'thesis',
      kindLabel: 'Thesis',
    },
    {
      authors: 'Michele Boldo, Mirco De Marchi, Enrico Martini, Stefano Aldegheri, Davide Quaglia, Nicola Bombieri, Franco Fummi',
      title: 'BeFine: Offloading Real-time Multi-camera 3D Human Pose Estimation on Edge Computing Devices',
      venue: 'Expert Systems with Applications',
      year: 2024,
      kind: 'journal',
      kindLabel: 'Rivista',
    },
    {
      authors: 'Mirco De Marchi, Cristian Turetta, Graziano Pravadelli, Nicola Bombieri',
      title: 'Combining 3D Human Pose Estimation, IMU Sensors for Human Identification, Tracking in Multi-Person Environments',
      venue: 'IEEE Sensors Letters',
      year: 2024,
      kind: 'journal',
      kindLabel: 'Rivista',
      firstAuthor: true,
    },
    {
      authors: 'Federico Cunico, Stefano Aldegheri, Andrea Avogaro, Michele Boldo, Nicola Bombieri, Luigi Capogrosso, Ariel Caputo, Damiano Carra, Stefano Centomo, Dong Seon Cheng, Ettore Cinquetti, Marco Cristani, Mirco De Marchi, Florenc Demrozi, et al.',
      title: 'Enhancing Safety and Privacy in Industry 4.0: The ICE Laboratory Case Study',
      venue: 'IEEE Access',
      year: 2024,
      kind: 'journal',
      kindLabel: 'Rivista',
    },
    {
      authors: 'Michele Boldo, Mirco De Marchi, Enrico Martini, Stefano Aldegheri, Nicola Bombieri',
      title: 'Domain-Adaptive Online Active Learning for Real-Time Human Pose Estimation at the Edge',
      venue: 'IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems',
      year: 2024,
      kind: 'journal',
      kindLabel: 'Rivista',
    },
    {
      authors: 'Stefano Aldegheri, Michele Boldo, Mirco De Marchi, Roberto Di Marco, Enrico Martini, Nicola Bombieri',
      title: 'A Verification Platform for Human Pose Estimation Models',
      venue: 'IEEE Latin American Test Symposium (LATS)',
      year: 2024,
      kind: 'conference',
      kindLabel: 'Conferenza',
    },
    {
      authors: 'Mirco De Marchi, Nicola Bombieri',
      title: 'Orchestration-aware optimization of ROS2 communication protocols',
      venue: 'ACM/IEEE Design, Automation and Test in Europe (DATE)',
      year: 2023,
      kind: 'conference',
      kindLabel: 'Conferenza',
      link: 'https://www.di.univr.it/?ent=pubbdip&id=1115828',
      firstAuthor: true,
    },
    {
      authors: 'Mirco De Marchi, Cristian Turetta, Graziano Pravadelli, Nicola Bombieri',
      title: 'Real-Time Multi-Person Identification and Tracking via HPE and IMU Data Fusion',
      venue: 'ACM/IEEE Design, Automation and Test in Europe (DATE)',
      year: 2023,
      kind: 'conference',
      kindLabel: 'Conferenza',
      link: 'https://www.di.univr.it/?ent=pubbdip&id=1115846',
      firstAuthor: true,
    },
    {
      authors: 'Michele Boldo, Nicola Bombieri, Stefano Centomo, Mirco De Marchi, Florenc Demrozi, Graziano Pravadelli, Davide Quaglia, Cristian Turetta',
      title: 'Integrating wearable and camera based monitoring in the digital twin for safety assessment in the Industry 4.0 era',
      venue: 'ISoLA 2022',
      year: 2022,
      kind: 'conference',
      kindLabel: 'Conferenza',
      link: 'https://link.springer.com/chapter/10.1007/978-3-031-19762-8_13',
    },
    {
      authors: 'Michele Boldo, Nicola Bombieri, Mirco De Marchi, Luca Geretti, Samuele Germiniani, Graziano Pravadelli',
      title: 'Risk Assessment and Prediction in Human-Robot Interaction Through Assertion Mining and Pose Estimation',
      venue: 'IEEE Latin American Test Symposium (LATS)',
      year: 2022,
      kind: 'conference',
      kindLabel: 'Conferenza',
      link: 'https://ieeexplore.ieee.org/document/9936899',
    },
    {
      authors: 'Boldo Michele, Martini Enrico, Aldegheri Stefano, De Marchi Mirco, Vale\u2019 Nicola, Filippetti Mirko, Smania Nicola, Bertucco Matteo, Picelli Alessandro, Bombieri Nicola',
      title: 'Real-time Human Pose Estimation at the Edge for Gait Analysis at a Distance',
      venue: 'IEEE DCOSS 2022',
      year: 2022,
      kind: 'conference',
      kindLabel: 'Conferenza',
      link: 'https://ieeexplore.ieee.org/document/9881695',
    },
    {
      authors: 'De Marchi Mirco, Lumpp Francesco, Martini Enrico, Boldo Michele, Aldegheri Stefano, Bombieri Nicola',
      title: 'Efficient ROS-Compliant CPU-iGPU Communication on Embedded Platforms',
      venue: 'Journal of Low Power Electronics and Applications (JLPEA)',
      year: 2021,
      kind: 'journal',
      kindLabel: 'Rivista',
      link: 'https://doi.org/10.3390/jlpea11020024',
      firstAuthor: true,
    },
  ],


  researchExperience: [
    {
      period: 'aprile 2024 – settembre 2024',
      role: 'Visiting student',
      place: 'University of Waterloo, Ontario, Canada',
      supervisor: 'Hiren Patel',
      details: [
        'Ricerca e sviluppo di tecniche di ottimizzazione per reti neurali convoluzionali su dispositivi embedded dotati di GPU.',
        'Analisi di algoritmi paralleli su GPU per la convoluzione, progettazione di tecniche di quantization e pruning.',
      ],
    },
    {
      period: '18 – 22 settembre 2023',
      role: 'Summer School ELLIS: Large-scale AI for Research and Industry',
      place: 'Università di Modena e Reggio Emilia (UNIMORE), Modena',
      details: [
        'Approccio scientifico a Machine Learning e Deep Learning, sfruttando il parallelismo su GPU e le risorse HPC.',
      ],
    },
    {
      period: 'agosto 2023 – settembre 2023',
      role: 'Contratto di prestazione occasionale',
      place: 'Università di Verona, Dipartimento di Ingegneria per la Medicina d\u2019Innovazione',
      supervisor: 'Nicola Bombieri',
      details: [
        'Sviluppo di una libreria ROS per architetture con memoria condivisa.',
        'Finanziamento: €3.500.',
      ],
    },
    {
      period: 'dicembre 2021 – febbraio 2022',
      role: 'Contratto di prestazione occasionale',
      place: 'Università di Verona, Dipartimento di Informatica',
      supervisor: 'Nicola Bombieri',
      details: [
        'Sviluppo di una libreria ROS per architetture con memoria condivisa.',
        'Finanziamento: €3.680.',
      ],
    },
    {
      period: '3 – 6 settembre 2022',
      role: 'Summer School PUMPS+AI',
      place: 'Barcelona Supercomputing Center (BSC)',
      details: [
        'Strumenti e applicazioni di intelligenza artificiale e deep learning ottimizzati su GPU.',
      ],
    },
    {
      period: 'febbraio 2021 – giugno 2021',
      role: 'Ottimizzazione dei protocolli di comunicazione per piattaforme eterogenee di edge computing',
      place: 'Università di Verona, Laboratorio PARCO',
      supervisor: 'Nicola Bombieri',
      details: [
        'Analisi del sovraccarico introdotto dalla comunicazione ROS in sistemi distribuiti con architetture eterogenee (CPU-iGPU).',
        'Ottimizzazione di CNN in relazione al paradigma Edge Computing, con Python, C++, Torch e TensorRT.',
      ],
    },
    {
      period: 'gennaio 2020 – gennaio 2021',
      role: 'Borsa di ricerca',
      place: 'Università di Verona, Dipartimento di Informatica · in collaborazione con EDALab',
      supervisor: 'Graziano Pravadelli',
      details: [
        'Libreria per integrare metodologie di intelligenza artificiale in BOXIO, piattaforma per il mondo IoT e Industria 4.0.',
        'Programmazione a basso livello in C e C++, protocolli Zigbee, Modbus, UART, SPI, I2C.',
        'Finanziamento: €7.000.',
      ],
    },
    {
      period: '1 luglio 2019 – 30 settembre 2019',
      role: 'Collaborazione di ricerca e sviluppo nella ristorazione',
      place: 'Università di Verona · Digital Restaurant',
      supervisor: 'Nicola Bombieri',
      details: [
        'Applicazione per la ristorazione con modelli di riconoscimento vocale ottimizzati su smartphone e tablet.',
        'Sviluppo del backend: RESTful Web API in Python.',
        'Finanziamento: €2.500.',
      ],
    },
    {
      period: 'agosto 2018 – maggio 2019',
      role: 'Ricerca e sviluppo su un sistema operativo Linux-like',
      place: 'Università di Verona, Dipartimento di Informatica · MentOS',
      supervisor: 'Graziano Pravadelli',
      details: [
        'Sviluppo e implementazione di MentOS, sistema operativo educativo per la gestione della memoria.',
        'Buddy system, paginazione, system call, memoria condivisa e heap dei processi.',
        'Programmazione in C con Git, modello GitFlow e Doxygen.',
      ],
    },
  ],

  teaching: [
    { period: 'maggio – giugno 2026', course: 'Interazione efficace con l\u2019AI (2^ ed., riservata)', place: 'Progetto Scoperta (TANDEM)', note: 'Corso di orientamento (15 ore) riservato agli studenti dell\u2019Istituto Dal Cero di San Bonifacio.' },
    { period: 'aprile – maggio 2026', course: 'Interazione efficace con l\u2019AI (2^ ed., libera)', place: 'Progetto Scoperta (TANDEM)', note: 'Corso di orientamento (15 ore) aperto a tutti gli studenti delle scuole secondarie della provincia di Verona.' },
    { period: 'aprile – maggio 2026', course: 'Programmazione di sistemi ciberfisici (2^ ed.)', place: 'Progetto Scoperta (TANDEM)', note: 'Corso di orientamento (15 ore) per studenti della scuola secondaria.' },
    { period: 'aprile – maggio 2025', course: 'Programmazione di sistemi ciberfisici', place: 'Progetto Scoperta (TANDEM)', note: 'Corso di orientamento (15 ore) per studenti della scuola secondaria.' },
    { period: 'aprile – maggio 2025', course: 'Interazione efficace con l\u2019AI (1^ ed., libera)', place: 'Progetto Scoperta (TANDEM)', note: 'Corso di orientamento (15 ore) aperto a tutti gli studenti delle scuole secondarie della provincia di Verona.' },
    { period: 'febbraio 2023 – luglio 2024', course: 'Linguaggi e strumenti di programmazione con laboratorio', place: 'Università di Verona', note: 'Responsabile del corso: Nicola Bombieri · €840' },
    { period: 'ottobre 2023 – febbraio 2024', course: 'Advanced Computer Architecture', place: 'Università di Verona', note: 'Responsabile del corso: Nicola Bombieri · €560' },
    { period: 'ottobre 2022 – luglio 2023', course: 'Advanced Computer Architecture', place: 'Università di Verona', note: 'Responsabile del corso: Nicola Bombieri · €560' },
    { period: 'marzo – giugno 2022', course: 'Parallel Programming', place: 'Università di Verona', note: 'Lezioni di laboratorio in CUDA, profiling su GPU avanzate.' },
    { period: 'ottobre 2020 – luglio 2021', course: 'Sistemi Operativi', place: 'Università di Verona', note: 'Responsabile del corso: Graziano Pravadelli · €1.200' },
    { period: 'ottobre 2020 – luglio 2021', course: 'Programmazione 1', place: 'Università di Verona', note: 'Responsabile del corso: Nicola Bombieri · €1.200' },
    { period: 'ottobre 2019 – luglio 2020', course: 'Programmazione 1', place: 'Università di Verona', note: 'Responsabile del corso: Nicola Bombieri · €1.200' },
  ],


  professionalExperience: [
    {
      period: 'febbraio 2025 – oggi',
      role: 'Project Manager',
      place: 'ADI Labs',
      current: true,
      details: [
        'Guido un team di 7 persone che sviluppa prodotti SaaS con IA per HoReCa, farmaceutico, RSA e industria alimentare.',
        'Ho portato in produzione 2 prodotti con IA, pubblicati su App Store e Google Play e usati da clienti paganti: Sappylo da 10 mesi, Nyxo da 8.',
        'Ho introdotto Scrum e portato il team a rilasci settimanali, fino a 2-3 a settimana.',
        'Ho guidato il passaggio da prototipo a prodotto vendibile: rilasci automatici (CI/CD), ambienti di test a scaglioni prima della produzione, infrastruttura ottimizzata.',
        'Ho progettato con il team un\u2019architettura IA a cascata: un modello locale risolve circa il 90% dei casi e un modello via API interviene solo su quelli difficili, abbattendo i costi delle API.',
        'Sappylo (8 mesi di sviluppo, 3 persone): monitoraggio dei frigoriferi per l\u2019HACCP che compila in automatico il registro delle temperature e segnala porte aperte, spine staccate e guasti prima che la merce vada persa.',
        'Nyxo (10 mesi di sviluppo, 3 persone part-time): analisi delle spese che classifica in automatico l\u201985% delle voci in fattura e mostra all\u2019attivit\u00e0 dove pu\u00f2 risparmiare.',
      ],
    },
    {
      period: 'settembre 2025 – novembre 2025',
      role: 'Specialista ROS2, sistemi di visione',
      place: 'EDALab',
      details: [
        'Chiamato come specialista ROS su un progetto: connettore ROS2 per un sistema di visione su NVIDIA Jetson che rileva gli oggetti e ne stima la posa.',
        'Ottimizzazione della pipeline di comunicazione del sistema.',
      ],
    },
    {
      period: 'gennaio 2020 – gennaio 2021',
      role: 'Sviluppatore firmware per sistemi embedded',
      place: 'EDALab',
      details: [
        'Libreria per integrare metodologie di intelligenza artificiale in BOXIO, piattaforma per il mondo IoT e Industria 4.0.',
        'Programmazione a basso livello in C/C++ e protocolli Zigbee, Modbus, UART, SPI, I2C.',
      ],
    },
    {
      period: '1 luglio 2019 – 30 settembre 2019',
      role: 'Sviluppo software nella ristorazione',
      place: 'Digital Restaurant',
      details: [
        'Applicazione per la ristorazione con modelli di riconoscimento vocale ottimizzati su smartphone e tablet.',
        'Backend: RESTful Web API in Python.',
      ],
    },
    {
      period: 'febbraio 2021 – giugno 2021',
      role: 'Tirocinio di laurea magistrale',
      place: 'Università di Verona, Laboratorio PARCO',
      details: [
        'Ottimizzazione dei protocolli di comunicazione per piattaforme eterogenee di edge computing.',
        'Python e C++ con Torch e TensorRT; approfondimento di ROS.',
      ],
    },
    {
      period: 'agosto 2018 – maggio 2019',
      role: 'Tirocinio di laurea triennale',
      place: 'Università di Verona, Laboratorio ESD',
      details: [
        'MentOS: sistema operativo educativo Linux-like per la gestione della memoria.',
        'C, GitFlow, Doxygen.',
      ],
    },
  ],

  education: [
    {
      period: 'febbraio 2022 – maggio 2025',
      degree: 'Dottorato in Informatica',
      place: 'Università di Verona, Dipartimento di Ingegneria per la Medicina di Innovazione',
      note: 'Argomento di ricerca: Intelligenza Artificiale. Titolo: “On the Multi-Modal Human Motion Analysis for Edge Computing”. Supervisore: Nicola Bombieri.',
      link: 'https://hdl.handle.net/20.500.14242/208364',
    },
    {
      period: 'ottobre 2019 – ottobre 2021',
      degree: 'Laurea Magistrale in Computer Engineering for Robotics and Smart Industries',
      place: 'Università di Verona, Dipartimento di Informatica',
      note: '110/110 con lode · GPA 29,1/30. Tesi: “Inferenza di un modello CNN sfruttando la comunicazione CPU-iGPU in un sistema distribuito compatibile con ROS”. Supervisore: Nicola Bombieri.',
    },
    {
      period: 'ottobre 2016 – luglio 2019',
      degree: 'Laurea Triennale in Informatica',
      place: 'Università di Verona',
      note: '110/110 con lode · GPA 29,4/30. Tesi: “Kernel Linux: Gestione della Memoria”. Supervisore: Graziano Pravadelli.',
    },
    {
      period: 'settembre 2010 – luglio 2016',
      degree: 'Diploma di Maturità Scientifica',
      place: 'Liceo delle Scienze Applicate “Carlo Anti”, Villafranca di Verona',
      note: '100/100.',
    },
  ],

  skillGroups: [
    { title: 'Gestione', items: ['Guida di team tecnici', 'Scrum', 'Rilasci continui (CI/CD)', 'Da prototipo a prodotto', 'Rapporto con i clienti'] },
    { title: 'Intelligenza artificiale', items: ['Deep learning', 'Computer vision', 'Stima della posa umana', 'Pruning e quantizzazione', 'Knowledge distillation', 'Apprendimento attivo', 'Modelli locali e via API'] },
    { title: 'Tecnologie', items: ['Python', 'PyTorch', 'TensorFlow', 'TensorRT', 'ONNX', 'C/C++', 'CUDA', 'NVIDIA Jetson', 'ROS2', 'NestJS', 'Vue.js', 'n8n'] },
  ],

  tools: ['Scrum', 'CI/CD', 'Git'],

  marqueeItems: [
    'Prodotti IA in produzione',
    'Architetture a cascata',
    'Ottimizzazione dei modelli',
    'Computer vision',
    'Edge computing',
    'Da prototipo a prodotto',
    'Scrum',
    'Formazione sull\u2019IA',
  ],
};

// ============================================================
// ENGLISH
// ============================================================

export const en: SiteContent = {
  stats: [
    { value: '2', label: 'AI SaaS products in production' },
    { value: '90%', label: 'of cases solved by the local model, no API' },
    { value: '182', label: 'citations of 11 international publications' },
    { value: '7', label: 'people in the team I lead' },
  ],

  timeline: [
    { period: '2016', title: 'High School Diploma in Applied Sciences', place: 'IIS Carlo Anti, Villafranca di Verona', tag: 'roots', tagLabel: 'Roots', text: '100/100. The foundations: math, physics, and curiosity about computers.' },
    { period: '2016 – 2019', title: "Bachelor's Degree in Computer Science", place: 'University of Verona', tag: 'academia', tagLabel: 'Academia', text: '110/110 with honors. Thesis on the Linux kernel: memory management.' },
    { period: '2019 – 2021', title: "Master's Degree in Computer Engineering for Robotics and Smart Industries", place: 'University of Verona', tag: 'academia', tagLabel: 'Academia', text: '110/110 with honors (GPA 29.1/30). Thesis on CPU-iGPU ROS communication protocols.' },
    { period: '2019 – 2021', title: 'First collaborations with companies', place: 'EDALab · Digital Restaurant', tag: 'industry', tagLabel: 'Industry', text: 'Embedded firmware for IoT (BOXIO) and speech recognition for hospitality: research meets product.' },
    { period: '2022 – 2025', title: 'PhD in Computer Science', place: 'University of Verona · DIMI', tag: 'academia', tagLabel: 'Academia', text: 'Research topic: Artificial Intelligence. Multi-modal human motion analysis for edge computing: IMU sensors, pose estimation, telemedicine, and industrial safety.' },
    { period: '2024', title: 'Visiting Student', place: 'University of Waterloo, Canada', tag: 'academia', tagLabel: 'Academia', text: 'Six months optimizing convolutional neural networks on GPU-enabled embedded devices.' },
    { period: 'February 2025', title: 'Project Manager', place: 'ADI Labs · Verona', tag: 'industry', tagLabel: 'Industry', text: 'I lead a 7-person team that shipped two AI SaaS products to production: Sappylo and Nyxo.' },
  ],

  researchAreas: [
    { icon: 'sensor', title: 'Sensor fusion', text: 'Multi-person human pose estimation: wearable IMU sensors and cameras, to accurately identify and track the monitored subject.' },
    { icon: 'heart', title: 'Telemedicine', text: 'A privacy-aware platform for 3D pose estimation in patients\u2019 homes, with reliable fall detection.' },
    { icon: 'shield', title: 'Industrial safety', text: 'Multi-person, multi-view for Industry 4.0: pose forecasting, human-machine collisions, and operator danger zones.' },
    { icon: 'chip', title: 'Edge optimization', text: 'Pruning, quantization, and zero-copy ROS/CPU-iGPU protocols for inference on low-power devices.' },
  ],


  publications: [
    {
      authors: 'Mirco De Marchi',
      title: 'On the Multi-Modal Human Motion Analysis for Edge Computing',
      venue: 'University of Verona, Department of Engineering for Innovation in Medicine',
      year: 2025,
      kind: 'thesis',
      kindLabel: 'Thesis',
    },
    {
      authors: 'Michele Boldo, Mirco De Marchi, Enrico Martini, Stefano Aldegheri, Davide Quaglia, Nicola Bombieri, Franco Fummi',
      title: 'BeFine: Offloading Real-time Multi-camera 3D Human Pose Estimation on Edge Computing Devices',
      venue: 'Expert Systems with Applications',
      year: 2024,
      kind: 'journal',
      kindLabel: 'Journal',
    },
    {
      authors: 'Federico Cunico, Stefano Aldegheri, Andrea Avogaro, Michele Boldo, Nicola Bombieri, Luigi Capogrosso, Ariel Caputo, Damiano Carra, Stefano Centomo, Dong Seon Cheng, Ettore Cinquetti, Marco Cristani, Mirco De Marchi, Florenc Demrozi, et al.',
      title: 'Enhancing Safety and Privacy in Industry 4.0: The ICE Laboratory Case Study',
      venue: 'IEEE Access',
      year: 2024,
      kind: 'journal',
      kindLabel: 'Journal',
    },
    {
      authors: 'Mirco De Marchi, Cristian Turetta, Graziano Pravadelli, Nicola Bombieri',
      title: 'Combining 3D Human Pose Estimation, IMU Sensors for Human Identification, Tracking in Multi-Person Environments',
      venue: 'IEEE Sensors Letters',
      year: 2024,
      kind: 'journal',
      kindLabel: 'Journal',
      firstAuthor: true,
    },
    {
      authors: 'Michele Boldo, Mirco De Marchi, Enrico Martini, Stefano Aldegheri, Nicola Bombieri',
      title: 'Domain-Adaptive Online Active Learning for Real-Time Human Pose Estimation at the Edge',
      venue: 'IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems',
      year: 2024,
      kind: 'journal',
      kindLabel: 'Journal',
    },
    {
      authors: 'Stefano Aldegheri, Michele Boldo, Mirco De Marchi, Roberto Di Marco, Enrico Martini, Nicola Bombieri',
      title: 'A Verification Platform for Human Pose Estimation Models',
      venue: 'IEEE Latin American Test Symposium (LATS)',
      year: 2024,
      kind: 'conference',
      kindLabel: 'Conference',
    },
    {
      authors: 'Mirco De Marchi, Nicola Bombieri',
      title: 'Orchestration-aware optimization of ROS2 communication protocols',
      venue: 'ACM/IEEE Design, Automation and Test in Europe (DATE)',
      year: 2023,
      kind: 'conference',
      kindLabel: 'Conference',
      link: 'https://www.di.univr.it/?ent=pubbdip&id=1115828',
      firstAuthor: true,
    },
    {
      authors: 'Mirco De Marchi, Cristian Turetta, Graziano Pravadelli, Nicola Bombieri',
      title: 'Real-Time Multi-Person Identification and Tracking via HPE and IMU Data Fusion',
      venue: 'ACM/IEEE Design, Automation and Test in Europe (DATE)',
      year: 2023,
      kind: 'conference',
      kindLabel: 'Conference',
      link: 'https://www.di.univr.it/?ent=pubbdip&id=1115846',
      firstAuthor: true,
    },
    {
      authors: 'Michele Boldo, Nicola Bombieri, Stefano Centomo, Mirco De Marchi, Florenc Demrozi, Graziano Pravadelli, Davide Quaglia, Cristian Turetta',
      title: 'Integrating wearable and camera based monitoring in the digital twin for safety assessment in the Industry 4.0 era',
      venue: 'ISoLA 2022',
      year: 2022,
      kind: 'conference',
      kindLabel: 'Conference',
      link: 'https://link.springer.com/chapter/10.1007/978-3-031-19762-8_13',
    },
    {
      authors: 'Michele Boldo, Nicola Bombieri, Mirco De Marchi, Luca Geretti, Samuele Germiniani, Graziano Pravadelli',
      title: 'Risk Assessment and Prediction in Human-Robot Interaction Through Assertion Mining and Pose Estimation',
      venue: 'IEEE Latin American Test Symposium (LATS)',
      year: 2022,
      kind: 'conference',
      kindLabel: 'Conference',
      link: 'https://ieeexplore.ieee.org/document/9936899',
    },
    {
      authors: 'Boldo Michele, Martini Enrico, Aldegheri Stefano, De Marchi Mirco, Vale\u2019 Nicola, Filippetti Mirko, Smania Nicola, Bertucco Matteo, Picelli Alessandro, Bombieri Nicola',
      title: 'Real-time Human Pose Estimation at the Edge for Gait Analysis at a Distance',
      venue: 'IEEE DCOSS 2022',
      year: 2022,
      kind: 'conference',
      kindLabel: 'Conference',
      link: 'https://ieeexplore.ieee.org/document/9881695',
    },
    {
      authors: 'De Marchi Mirco, Lumpp Francesco, Martini Enrico, Boldo Michele, Aldegheri Stefano, Bombieri Nicola',
      title: 'Efficient ROS-Compliant CPU-iGPU Communication on Embedded Platforms',
      venue: 'Journal of Low Power Electronics and Applications (JLPEA)',
      year: 2021,
      kind: 'journal',
      kindLabel: 'Journal',
      link: 'https://doi.org/10.3390/jlpea11020024',
      firstAuthor: true,
    },
  ],


  researchExperience: [
    {
      period: 'April 2024 – September 2024',
      role: 'Visiting Student',
      place: 'University of Waterloo, Ontario, Canada',
      supervisor: 'Hiren Patel',
      details: [
        'Research and development of optimization techniques for convolutional neural networks on GPU-enabled embedded devices.',
        'Analysis of parallel GPU algorithms for convolution, design of quantization and pruning techniques.',
      ],
    },
    {
      period: 'September 18 – 22, 2023',
      role: 'ELLIS Summer School: Large-scale AI for Research and Industry',
      place: 'University of Modena and Reggio Emilia (UNIMORE), Modena',
      details: [
        'Scientific approach to Machine Learning and Deep Learning, leveraging GPU parallelism and HPC resources.',
      ],
    },
    {
      period: 'August 2023 – September 2023',
      role: 'Occasional freelance contract',
      place: 'University of Verona, Department of Engineering for Innovation Medicine',
      supervisor: 'Nicola Bombieri',
      details: [
        'Development of a ROS library for shared-memory architectures.',
        'Funding: €3,500.',
      ],
    },
    {
      period: 'December 2021 – February 2022',
      role: 'Occasional freelance contract',
      place: 'University of Verona, Department of Computer Science',
      supervisor: 'Nicola Bombieri',
      details: [
        'Development of a ROS library for shared-memory architectures.',
        'Funding: €3,680.',
      ],
    },
    {
      period: 'September 3 – 6, 2022',
      role: 'PUMPS+AI Summer School',
      place: 'Barcelona Supercomputing Center (BSC)',
      details: [
        'Artificial intelligence and deep learning tools and applications optimized on GPUs.',
      ],
    },
    {
      period: 'February 2021 – June 2021',
      role: 'Optimization of communication protocols for heterogeneous edge computing platforms',
      place: 'University of Verona, PARCO Laboratory',
      supervisor: 'Nicola Bombieri',
      details: [
        'Analysis of the overhead introduced by ROS communication in distributed systems with heterogeneous (CPU-iGPU) architectures.',
        'CNN optimization in relation to the Edge Computing paradigm, with Python, C++, Torch, and TensorRT.',
      ],
    },
    {
      period: 'January 2020 – January 2021',
      role: 'Research fellowship',
      place: 'University of Verona, Department of Computer Science · in collaboration with EDALab',
      supervisor: 'Graziano Pravadelli',
      details: [
        'Library to integrate artificial intelligence methodologies into BOXIO, a platform for the IoT and Industry 4.0 world.',
        'Low-level programming in C and C++, Zigbee, Modbus, UART, SPI, I2C protocols.',
        'Funding: €7,000.',
      ],
    },
    {
      period: 'July 1, 2019 – September 30, 2019',
      role: 'Research and development collaboration in the restaurant industry',
      place: 'University of Verona · Digital Restaurant',
      supervisor: 'Nicola Bombieri',
      details: [
        'App for the restaurant industry with speech recognition models optimized for smartphones and tablets.',
        'Backend development: RESTful Web APIs in Python.',
        'Funding: €2,500.',
      ],
    },
    {
      period: 'August 2018 – May 2019',
      role: 'Research and development on a Linux-like operating system',
      place: 'University of Verona, Department of Computer Science · MentOS',
      supervisor: 'Graziano Pravadelli',
      details: [
        'Development and implementation of MentOS, an educational operating system for memory management.',
        'Buddy system, paging, system calls, shared memory, and process heap.',
        'C programming with Git, GitFlow model, and Doxygen.',
      ],
    },
  ],

  teaching: [
    { period: 'May – June 2026', course: 'Effective interaction with AI (2nd ed., dedicated)', place: 'Scoperta Project (TANDEM)', note: 'Outreach course (15 hours) for the students of the Dal Cero Institute in San Bonifacio.' },
    { period: 'April – May 2026', course: 'Effective interaction with AI (2nd ed., open)', place: 'Scoperta Project (TANDEM)', note: 'Outreach course (15 hours) open to all secondary school students in the province of Verona.' },
    { period: 'April – May 2026', course: 'Programming of cyber-physical systems (2nd ed.)', place: 'Scoperta Project (TANDEM)', note: 'Outreach course (15 hours) for secondary school students.' },
    { period: 'April – May 2025', course: 'Programming of cyber-physical systems', place: 'Scoperta Project (TANDEM)', note: 'Outreach course (15 hours) for secondary school students.' },
    { period: 'April – May 2025', course: 'Effective interaction with AI (1st ed., open)', place: 'Scoperta Project (TANDEM)', note: 'Outreach course (15 hours) open to all secondary school students in the province of Verona.' },
    { period: 'February 2023 – July 2024', course: 'Programming languages and tools with laboratory', place: 'University of Verona', note: 'Course holder: Nicola Bombieri · €840' },
    { period: 'October 2023 – February 2024', course: 'Advanced Computer Architecture', place: 'University of Verona', note: 'Course holder: Nicola Bombieri · €560' },
    { period: 'October 2022 – July 2023', course: 'Advanced Computer Architecture', place: 'University of Verona', note: 'Course holder: Nicola Bombieri · €560' },
    { period: 'March – June 2022', course: 'Parallel Programming', place: 'University of Verona', note: 'CUDA laboratory lessons, profiling on advanced GPUs.' },
    { period: 'October 2020 – July 2021', course: 'Operating Systems', place: 'University of Verona', note: 'Course holder: Graziano Pravadelli · €1,200' },
    { period: 'October 2020 – July 2021', course: 'Programming 1', place: 'University of Verona', note: 'Course holder: Nicola Bombieri · €1,200' },
    { period: 'October 2019 – July 2020', course: 'Programming 1', place: 'University of Verona', note: 'Course holder: Nicola Bombieri · €1,200' },
  ],


  professionalExperience: [
    {
      period: 'February 2025 – today',
      role: 'Project Manager',
      place: 'ADI Labs',
      current: true,
      details: [
        'I lead a 7-person team building AI SaaS products for hospitality, pharma, care homes, and the food industry.',
        'Shipped 2 AI products to production, published on the App Store and Google Play and used by paying customers: Sappylo for 10 months, Nyxo for 8.',
        'Introduced Scrum and brought the team to weekly releases, up to 2-3 a week.',
        'Led the move from prototype to sellable product: automated releases (CI/CD), staged test environments before production, optimized infrastructure.',
        'Designed with the team a cascading AI architecture: a local model handles about 90% of cases and an API model steps in only for the hard ones, cutting API costs.',
        'Sappylo (8 months of development, 3 people): fridge monitoring for HACCP food safety that fills in the temperature log automatically and flags open doors, unplugged units, and faults before stock is lost.',
        'Nyxo (10 months of development, 3 part-time people): spending analytics that automatically classifies 85% of invoice lines and shows businesses where they can save.',
      ],
    },
    {
      period: 'September 2025 – November 2025',
      role: 'ROS2 specialist, vision systems',
      place: 'EDALab',
      details: [
        'Brought in as a ROS specialist on a project: a ROS2 connector for an NVIDIA Jetson vision system that detects objects and estimates their pose.',
        'Optimization of the system\u2019s communication pipeline.',
      ],
    },
    {
      period: 'January 2020 – January 2021',
      role: 'Embedded firmware developer',
      place: 'EDALab',
      details: [
        'Library to integrate AI methodologies into BOXIO, a platform for the IoT and Industry 4.0 world.',
        'Low-level programming in C/C++ and Zigbee, Modbus, UART, SPI, I2C protocols.',
      ],
    },
    {
      period: 'July 1, 2019 – September 30, 2019',
      role: 'Software development in the restaurant industry',
      place: 'Digital Restaurant',
      details: [
        'App for the restaurant industry with speech recognition models optimized for smartphones and tablets.',
        'Backend: RESTful Web APIs in Python.',
      ],
    },
    {
      period: 'February 2021 – June 2021',
      role: "Master's degree internship",
      place: 'University of Verona, PARCO Laboratory',
      details: [
        'Optimization of communication protocols for heterogeneous edge computing platforms.',
        'Python and C++ with Torch and TensorRT; in-depth study of ROS.',
      ],
    },
    {
      period: 'August 2018 – May 2019',
      role: "Bachelor's degree internship",
      place: 'University of Verona, ESD Laboratory',
      details: [
        'MentOS: an educational Linux-like operating system for memory management.',
        'C, GitFlow, Doxygen.',
      ],
    },
  ],

  education: [
    {
      period: 'February 2022 – May 2025',
      degree: 'PhD in Computer Science',
      place: 'University of Verona, Department of Engineering for Innovation Medicine',
      note: 'Research topic: Artificial Intelligence. Title: “On the Multi-Modal Human Motion Analysis for Edge Computing”. Supervisor: Nicola Bombieri.',
      link: 'https://hdl.handle.net/20.500.14242/208364',
    },
    {
      period: 'October 2019 – October 2021',
      degree: "Master's Degree in Computer Engineering for Robotics and Smart Industries",
      place: 'University of Verona, Department of Computer Science',
      note: '110/110 with honors · GPA 29.1/30. Thesis: “Inference of a CNN model exploiting CPU-iGPU communication in a ROS-compatible distributed system”. Supervisor: Nicola Bombieri.',
    },
    {
      period: 'October 2016 – July 2019',
      degree: "Bachelor's Degree in Computer Science",
      place: 'University of Verona',
      note: '110/110 with honors · GPA 29.4/30. Thesis: “The Linux Kernel from the Perspective of Memory Management”. Supervisor: Graziano Pravadelli.',
    },
    {
      period: 'September 2010 – July 2016',
      degree: 'High School Diploma in Applied Sciences',
      place: 'Liceo delle Scienze Applicate “Carlo Anti”, Villafranca di Verona',
      note: '100/100.',
    },
  ],

  skillGroups: [
    { title: 'Management', items: ['Leading technical teams', 'Scrum', 'Continuous delivery (CI/CD)', 'Prototype to product', 'Customer relations'] },
    { title: 'Artificial intelligence', items: ['Deep learning', 'Computer vision', 'Human pose estimation', 'Pruning and quantization', 'Knowledge distillation', 'Active learning', 'Local and API models'] },
    { title: 'Technologies', items: ['Python', 'PyTorch', 'TensorFlow', 'TensorRT', 'ONNX', 'C/C++', 'CUDA', 'NVIDIA Jetson', 'ROS2', 'NestJS', 'Vue.js', 'n8n'] },
  ],

  tools: ['Scrum', 'CI/CD', 'Git'],

  marqueeItems: [
    'AI products in production',
    'Cascading model architectures',
    'Model optimization',
    'Computer vision',
    'Edge computing',
    'Prototype to product',
    'Scrum',
    'AI training',
  ],
};


// ============================================================
// UI STRINGS — dizionario per le interfacce (nav, hero, ...)
// ============================================================

export interface UiStrings {
  nav: {
    label: string;
    home: string;
    story: string;
    timeline: string;
    today: string;
    research: string;
    industry: string;
    publications: string;
    skills: string;
    contacts: string;
    services: string;
    servicesPage: string;
    logo: string;
    linkedin: string;
    email: string;
    emailShort: string;
    openMenu: string;
    closeMenu: string;
    toggleTheme: string;
    switchToIt: string;
    switchToEn: string;
  };
  footer: { line: string; tagline: string };
  hero: {
    eyebrow: string;
    role: string;
    intro: string;
    ctaStory: string;
    ctaCv: string;
    photoAlt: string;
    location: string;
    scrollAria: string;
  };
  story: {
    eyebrow: string;
    title: string;
    text: string;
    academicPeriod: string;
    academicTitle: string;
    academicText: string;
    academicPoints: string[];
    academicCta: string;
    industryPeriod: string;
    industryTitle: string;
    industryText: string;
    industryPoints: string[];
    industryCta: string;
  };
  timeline: { eyebrow: string; title: string; text: string };
  currentRole: {
    eyebrow: string;
    title: string;
    text: string;
    period: string;
    location: string;
    descBefore: string;
    descTeam: string;
    descAfter: string;
    badges: string[];
    inBrief: string;
    summary: string[];
  };
  researchAreas: { eyebrow: string; title: string; text: string; linkLabel: string };
  services: {
    eyebrow: string;
    title: string;
    text: string;
    items: { icon: string; title: string; text: string; points: string[] }[];
    cta: string;
    more: string;
  };
  publications: { firstAuthor: string; read: string };
  skills: { toolsHeading: string };
  contactCta: { eyebrow: string; title: string; text: string; emailCta: string; cvCta: string };
  pageHeader: { backHome: string };
  research: { supervisor: string };
  today: string;
}

export const ui: Record<Locale, UiStrings> = {
  it: {
    nav: {
      label: 'Navigazione principale',
      home: 'Home',
      story: 'La mia storia',
      timeline: 'Il mio percorso',
      today: 'Oggi',
      research: 'Ricerca',
      industry: 'Azienda',
      publications: 'Pubblicazioni',
      skills: 'Competenze',
      contacts: 'Contatti',
      services: 'Servizi',
      servicesPage: 'Servizi',
      logo: 'Torna alla home',
      linkedin: 'Profilo LinkedIn',
      email: "Scrivimi un'email",
      emailShort: 'Email',
      openMenu: 'Apri il menu',
      closeMenu: 'Chiudi il menu',
      toggleTheme: 'Cambia tema (chiaro/scuro)',
      switchToIt: "Passa all'italiano",
      switchToEn: "Passa all'inglese",
    },
    footer: {
      line: '© {year} Mirco De Marchi · Verona, Italia',
      tagline: 'Dalla ricerca all\u2019azienda.',
    },
    hero: {
      eyebrow: 'Ciao, sono',
      role: 'Technical Project Manager · Prodotti IA · PhD in Intelligenza Artificiale',
      intro: 'Guido un team che ha portato in produzione due prodotti SaaS con IA. Vengo dalla ricerca sull\u2019ottimizzazione delle reti neurali: so come i modelli funzionano all\u2019interno, e lo uso per costruire prodotti affidabili e sostenibili nei costi.',
      ctaStory: 'Scopri la mia storia',
      ctaCv: 'Scarica il CV',
      photoAlt: 'Ritratto di Mirco De Marchi',
      location: 'Verona, Italia',
      scrollAria: 'Scorri per scoprire di più',
    },
    story: {
      eyebrow: 'La mia storia',
      title: 'Due mondi, una sola strada',
      text: "Prima l\u2019accademia, oggi l\u2019azienda: due percorsi, uno dopo l\u2019altro.",
      academicPeriod: '2016 – 2025',
      academicTitle: 'Il mondo accademico',
      academicText: "Dall\u2019Università di Verona al dottorato: studio, ricerca e insegnamento.",
      academicPoints: [
        'Laurea triennale e magistrale: 110/110 con lode',
        'PhD in Informatica: analisi del movimento su edge computing',
        '11 pubblicazioni in conferenze e riviste internazionali',
        'Visiting student alla University of Waterloo (2024)',
        'Tutor in corsi di programmazione, sistemi operativi e architetture parallele',
      ],
      academicCta: 'Scopri la ricerca',
      industryPeriod: '2019 – oggi',
      industryTitle: 'Il mondo aziendale',
      industryText: 'Collaborazioni con aziende del territorio, fino alla carriera aziendale di oggi.',
      industryPoints: [
        'Sviluppatore firmware embedded per EDALab (Industria 4.0)',
        'Sviluppo software per Digital Restaurant: riconoscimento vocale e NLP',
        'Progetti finanziati in collaborazione con imprese del territorio',
        'Oggi: Project Manager in ADI Labs, 2 prodotti SaaS con IA in produzione',
      ],
      industryCta: 'Scopri il mondo aziendale',
    },
    timeline: {
      eyebrow: 'Percorso',
      title: 'Il mio percorso',
      text: 'Dal diploma al ruolo di Project Manager: scelte, studi e un cambio di rotta.',
    },
    currentRole: {
      eyebrow: 'Oggi',
      title: 'Prodotti IA, dal prototipo alla produzione',
      text: 'Dopo il dottorato ho scelto l\u2019azienda. In ADI Labs, a Verona, guido lo sviluppo di prodotti SaaS con IA usati da clienti paganti.',
      period: 'febbraio 2025 — oggi',
      location: 'Verona, Italia',
      descBefore: 'Guido un team di',
      descTeam: '7 persone',
      descAfter: 'che sviluppa prodotti SaaS con IA per HoReCa, farmaceutico, RSA e industria alimentare.',
      badges: ['Scrum', 'CI/CD', 'IA in produzione'],
      inBrief: 'In breve',
      summary: [
        'Sappylo: registro HACCP delle temperature compilato in automatico e allarmi prima che la merce vada persa',
        'Nyxo: l\u201985% delle voci in fattura classificato in automatico per capire dove risparmiare',
        'Architettura a cascata: il modello locale risolve circa il 90% dei casi, l\u2019API solo quelli difficili',
        'Rilasci automatici ogni settimana, fino a 2-3 a settimana',
      ],
    },
    researchAreas: {
      eyebrow: 'Ricerca',
      title: 'Quello che ho studiato',
      text: 'Analizzare il movimento delle persone con i sensori e riuscirci in tempo reale su dispositivi a basso consumo.',
      linkLabel: 'Tutte le pubblicazioni e l\u2019esperienza di ricerca',
    },
    services: {
      eyebrow: 'Servizi',
      title: 'Consulenza e formazione sull\u2019IA',
      text: 'Porto in azienda e a scuola quello che ho imparato tra ricerca e progetti reali: usare l\u2019intelligenza artificiale con metodo, in sicurezza e con spirito critico.',
      items: [
        {
          icon: 'briefcase',
          title: 'Consulenza informatica per l\u2019IA',
          text: 'Portare l\u2019IA nei processi aziendali.',
          points: [
            'Analisi dei casi d\u2019uso',
            'Scelta degli strumenti e protezione dei dati',
            'Agenti e automazioni',
          ],
        },
        {
          icon: 'graduation',
          title: 'Formazione sull\u2019IA',
          text: 'Corsi pratici, con demo dal vivo.',
          points: [
            'Aziende',
            'Scuole',
            'Università di Verona',
          ],
        },
      ],
      cta: 'Parliamone',
      more: 'Scopri i servizi e i progetti',
    },
    publications: { firstAuthor: 'primo autore', read: 'Leggi' },
    skills: { toolsHeading: 'Strumenti e metodi' },
    contactCta: {
      eyebrow: 'Contatti',
      title: 'Scrivimi',
      text: 'Cerchi un project manager o un ingegnere che porti l\u2019IA dal prototipo alla produzione? Oppure vuoi portare l\u2019IA nella tua azienda o nella tua scuola? Scrivimi, rispondo volentieri.',
      emailCta: "Scrivimi un'email",
      cvCta: 'Scarica il CV',
    },
    pageHeader: { backHome: 'Torna alla home' },
    research: { supervisor: 'Supervisore:' },
    today: 'Oggi',
  },


  en: {
    nav: {
      label: 'Main navigation',
      home: 'Home',
      story: 'My story',
      timeline: 'My journey',
      today: 'Today',
      research: 'Research',
      industry: 'Industry',
      publications: 'Publications',
      skills: 'Skills',
      contacts: 'Contact',
      services: 'Services',
      servicesPage: 'Services',
      logo: 'Back to home',
      linkedin: 'LinkedIn profile',
      email: 'Email me',
      emailShort: 'Email',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      toggleTheme: 'Toggle theme (light/dark)',
      switchToIt: 'Switch to Italian',
      switchToEn: 'Switch to English',
    },
    footer: {
      line: '© {year} Mirco De Marchi · Verona, Italy',
      tagline: 'From research to industry.',
    },
    hero: {
      eyebrow: "Hi, I'm",
      role: 'Technical Project Manager · AI products · PhD in Artificial Intelligence',
      intro: 'I lead a team that shipped two AI SaaS products to production. My background is research on neural network optimization: I know how models work inside, and I use it to build products that are reliable and affordable to run.',
      ctaStory: 'Discover my story',
      ctaCv: 'Download my CV (Italian)',
      photoAlt: 'Portrait of Mirco De Marchi',
      location: 'Verona, Italy',
      scrollAria: 'Scroll to discover more',
    },
    story: {
      eyebrow: 'My story',
      title: 'Two worlds, one path',
      text: 'First academia, now industry: two paths, one after the other.',
      academicPeriod: '2016 – 2025',
      academicTitle: 'The academic world',
      academicText: 'From the University of Verona to a PhD: study, research, and teaching.',
      academicPoints: [
        "Bachelor's and master's degrees: 110/110 with honors",
        'PhD in Computer Science: human motion analysis for edge computing',
        '11 publications in international conferences and journals',
        'Visiting student at the University of Waterloo (2024)',
        'Tutor in programming, operating systems, and architecture courses',
      ],
      academicCta: 'Explore my research',
      industryPeriod: '2019 – today',
      industryTitle: 'The corporate world',
      industryText: "Collaborations with local companies, up to today's corporate career.",
      industryPoints: [
        'Embedded firmware developer for EDALab (BOXIO, Industry 4.0)',
        'Software development for Digital Restaurant: speech recognition',
        'Funded projects in collaboration with local companies',
        'Today: Project Manager at ADI Labs, 2 AI SaaS products in production',
      ],
      industryCta: 'Explore the corporate world',
    },
    timeline: {
      eyebrow: 'Journey',
      title: 'My journey',
      text: 'From high school to Project Manager: choices, studies, and a change of course.',
    },
    currentRole: {
      eyebrow: 'Today',
      title: 'AI products, from prototype to production',
      text: 'After my PhD I chose industry. At ADI Labs in Verona I lead the development of AI SaaS products used by paying customers.',
      period: 'February 2025 — today',
      location: 'Verona, Italy',
      descBefore: 'I lead a team of',
      descTeam: '7 people',
      descAfter: 'building AI SaaS products for hospitality, pharma, care homes, and the food industry.',
      badges: ['Scrum', 'CI/CD', 'AI in production'],
      inBrief: 'In short',
      summary: [
        'Sappylo: HACCP temperature log filled in automatically, and alerts before stock is lost',
        'Nyxo: 85% of invoice lines classified automatically to show where to save',
        'Cascading architecture: the local model handles about 90% of cases, the API only the hard ones',
        'Automated weekly releases, up to 2-3 a week',
      ],
    },
    researchAreas: {
      eyebrow: 'Research',
      title: 'What I studied',
      text: 'Understanding human motion with sensors and running it in real time on low-power devices.',
      linkLabel: 'All publications and research experience',
    },
    services: {
      eyebrow: 'Services',
      title: 'AI consulting and training',
      text: 'I bring what I learned between research and real projects to companies and schools: using artificial intelligence with method, safely, and with a critical mind.',
      items: [
        {
          icon: 'briefcase',
          title: 'IT consulting for AI',
          text: 'Bringing AI into company processes.',
          points: [
            'Use case analysis',
            'Choice of tools and data protection',
            'Agents and automations',
          ],
        },
        {
          icon: 'graduation',
          title: 'AI training',
          text: 'Hands-on courses with live demos.',
          points: [
            'Companies',
            'Schools',
            'University of Verona',
          ],
        },
      ],
      cta: "Let's talk",
      more: 'Explore services and projects',
    },
    publications: { firstAuthor: 'first author', read: 'Read' },
    skills: { toolsHeading: 'Tools and methods' },
    contactCta: {
      eyebrow: 'Contact',
      title: "Let's talk?",
      text: "Looking for a project manager or engineer who takes AI from prototype to production? Or want to bring AI to your company or school? Write to me, I'll be happy to answer.",
      emailCta: 'Email me',
      cvCta: 'Download my CV (Italian)',
    },
    pageHeader: { backHome: 'Back to home' },
    research: { supervisor: 'Supervisor:' },
    today: 'Today',
  },
};

export function getContent(locale: Locale) {
  return locale === 'en' ? { data: en, t: ui.en } : { data: it, t: ui.it };
}

