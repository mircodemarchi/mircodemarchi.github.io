// ============================================================
// Pagina Servizi — consulenza e formazione sull'IA
// Contenuti bilingue (italiano / inglese)
// ============================================================

import type { Locale } from './content';

export interface TrainingProject {
  audience: string;
  icon: string;
  title: string;
  when: string;
  text: string;
  points: string[];
  link?: { href: string; label: string };
}

export interface TeachingStep {
  period: string;
  title: string;
  text: string;
}

export interface ServicesPageContent {
  header: { eyebrow: string; title: string; text: string };
  offer: { eyebrow: string; title: string; text: string };
  journey: { eyebrow: string; title: string; text: string; steps: TeachingStep[]; detailsTitle: string };
  projects: { eyebrow: string; title: string; text: string; items: TrainingProject[] };
}

const it: ServicesPageContent = {
  header: {
    eyebrow: 'Servizi',
    title: 'Consulenza e formazione sull\u2019IA',
    text: 'Dalla ricerca all\u2019aula: l\u2019IA spiegata ad aziende, università e scuole.',
  },
  offer: {
    eyebrow: 'Cosa offro',
    title: 'Due modi per lavorare insieme',
    text: '',
  },
  journey: {
    eyebrow: 'Percorso',
    title: 'Come ho imparato a insegnare',
    text: '',
    steps: [
      {
        period: '2019 – 2024',
        title: 'Tutor didattico all\u2019Università di Verona',
        text: 'Cinque corsi di informatica, lezioni di laboratorio.',
      },
      {
        period: '2022 – 2025',
        title: 'Dottorato sull\u2019intelligenza artificiale',
        text: 'Ottimizzazione dei modelli di IA.',
      },
      {
        period: '2025 – 2026',
        title: 'Corsi di orientamento sull\u2019IA',
        text: 'Progetto Scoperta: tre edizioni per le superiori.',
      },
      {
        period: '2026 – oggi',
        title: 'Formatore e consulente',
        text: 'Aziende, università e scuole.',
      },
    ],
    detailsTitle: 'I corsi che ho tenuto',
  },
  projects: {
    eyebrow: 'Progetti',
    title: 'I progetti di formazione di oggi',
    text: 'L\u2019IA amplifica le persone, non le sostituisce.',
    items: [
      {
        audience: 'Aziende',
        icon: 'briefcase',
        title: 'L\u2019IA nel lavoro',
        when: 'Da gennaio 2027 · con Plus Ultra',
        text: '',
        points: ['Corso rapido per titolari', 'Corso completo in 6 moduli', 'Percorsi su misura'],
      },
      {
        audience: 'Università di Verona',
        icon: 'graduation',
        title: 'Interazione efficace con l\u2019AI',
        when: 'TANDEM 2026/27 · febbraio 2027',
        text: '',
        points: ['15 ore per le superiori', 'Prompting e IA generativa', 'Oltre 20 scuole aderenti'],
        link: { href: 'https://tandem.univr.it/2026-2027/corsi/1113', label: 'Scheda del corso' },
      },
      {
        audience: 'Scuole',
        icon: 'users',
        title: 'Pensare con l\u2019IA',
        when: 'In progettazione',
        text: '',
        points: ['Conferenza in aula magna', '4 laboratori pratici', 'Pensiero critico e sicurezza'],
      },
    ],
  },
};

const en: ServicesPageContent = {
  header: {
    eyebrow: 'Services',
    title: 'AI consulting and training',
    text: 'From research to the classroom: AI explained to companies, universities, and schools.',
  },
  offer: {
    eyebrow: 'What I offer',
    title: 'Two ways to work together',
    text: '',
  },
  journey: {
    eyebrow: 'Journey',
    title: 'How I learned to teach',
    text: '',
    steps: [
      {
        period: '2019 – 2024',
        title: 'Teaching assistant at the University of Verona',
        text: 'Five computer science courses, lab lessons.',
      },
      {
        period: '2022 – 2025',
        title: 'PhD on artificial intelligence',
        text: 'Optimization of AI models.',
      },
      {
        period: '2025 – 2026',
        title: 'Outreach courses on AI',
        text: 'Scoperta Project: three editions for high schools.',
      },
      {
        period: '2026 – today',
        title: 'Trainer and consultant',
        text: 'Companies, university, and schools.',
      },
    ],
    detailsTitle: 'Courses I have taught',
  },
  projects: {
    eyebrow: 'Projects',
    title: 'Today\u2019s training projects',
    text: 'AI amplifies people, it does not replace them.',
    items: [
      {
        audience: 'Companies',
        icon: 'briefcase',
        title: 'AI at work',
        when: 'From January 2027 · with Plus Ultra',
        text: '',
        points: ['Short course for owners', 'Full course in 6 modules', 'Tailored programs'],
      },
      {
        audience: 'University of Verona',
        icon: 'graduation',
        title: 'Effective interaction with AI',
        when: 'TANDEM 2026/27 · February 2027',
        text: '',
        points: ['15 hours for high schools', 'Prompting and generative AI', 'More than 20 schools enrolled'],
        link: { href: 'https://tandem.univr.it/2026-2027/corsi/1113', label: 'Course page' },
      },
      {
        audience: 'Schools',
        icon: 'users',
        title: 'Thinking with AI',
        when: 'In design',
        text: '',
        points: ['Talk in the school auditorium', '4 hands-on labs', 'Critical thinking and safety'],
      },
    ],
  },
};

export function getServicesContent(locale: Locale): ServicesPageContent {
  return locale === 'en' ? en : it;
}
