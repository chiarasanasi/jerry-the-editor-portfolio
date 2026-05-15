import type { LocalizedString } from '@/lib/localized'

export type CareerEntry = {
  from: string
  to: string
  role: LocalizedString
  org: LocalizedString
  description: LocalizedString
}

export const career: CareerEntry[] = [
  {
    from: '2013',
    to: '',
    role: {
      en: 'Graduated in Figurative Arts, Music and Performing Arts',
      it: 'Laurea in Arti, Musica e Spettacolo',
    },
    org: { en: 'La Sapienza', it: 'La Sapienza' },
    description: {
      en: 'That mix of visual culture and storytelling is still the backbone of everything I do.',
      it: 'Quel mix di cultura visiva e storytelling è ancora la spina dorsale di tutto quello che faccio.',
    },
  },
  {
    from: '2014',
    to: '2017',
    role: { en: 'Freelance Editor', it: 'Freelance Editor' },
    org: {
      en: 'Institutions & public bodies',
      it: 'Istituzioni ed enti pubblici',
    },
    description: {
      en: 'Those years taught me how to adapt fast, solve problems, and understand what stories need in order to work.',
      it: 'Quegli anni mi hanno insegnato ad adattarmi velocemente, risolvere problemi e capire di cosa hanno bisogno le storie per funzionare.',
    },
  },
  {
    from: '2017',
    to: '2019',
    role: { en: 'Editor', it: 'Editor' },
    org: { en: 'PandoraTV', it: 'PandoraTV' },
    description: {
      en: 'News, YouTube formats, graphics, social content. A fast-paced environment that sharpened my timing, technique, and workflow discipline.',
      it: 'Notizie, format YouTube, grafica, contenuti social. Un ambiente ad alto ritmo che ha affinato il mio timing, la tecnica e la disciplina di workflow.',
    },
  },
  {
    from: '2019',
    to: '2025',
    role: { en: 'Conforming & VFX Editor', it: 'Conforming & VFX Editor' },
    org: { en: 'Rainbow CGI', it: 'Rainbow CGI' },
    description: {
      en: 'Worked on both full-CGI and live-action shows. Learned to navigate entire pipelines, from ingest to final delivery, working closely with different departments and understanding how every piece fits into the bigger picture.',
      it: 'Ho lavorato su serie sia full-CGI che live-action. Ho imparato a muovermi tra pipeline intere, dall\'ingest alla consegna finale, lavorando a stretto contatto con i diversi reparti e capendo come ogni pezzo si incastra nel quadro generale.',
    },
  },
  {
    from: '2020',
    to: '2024',
    role: {
      en: 'Teacher — Masterclasses on Premiere Pro and DaVinci Resolve',
      it: 'Docente — Masterclass su Premiere Pro e DaVinci Resolve',
    },
    org: { en: 'Rainbow Academy', it: 'Rainbow Academy' },
    description: {
      en: "Guiding new artists reminded me why I love this field: there's always something new to learn, and always a new way to tell a story.",
      it: "Guidare nuovi artisti mi ha ricordato perché amo questo settore: c'è sempre qualcosa di nuovo da imparare, e sempre un modo nuovo di raccontare una storia.",
    },
  },
]
