import type { LocalizedString, LocalizedArray } from '@/lib/localized'

export type Project = {
  slug: string
  title: string
  tagline?: LocalizedString
  client: string
  studio: string
  year?: string
  role: LocalizedString
  type: 'CGI' | 'Live-action' | 'AI'
  description: LocalizedString
  responsibilities: LocalizedArray
  cover: string
  toolIds?: string[]
  links?: { rbw?: string; youtube?: string }
}

export const projects: Project[] = [
  {
    slug: 'mission-map',
    title: 'Mission MAP',
    tagline: {
      en: 'Full-AI miniseries, from script to screen.',
      it: 'Miniserie full-AI, dalla sceneggiatura allo schermo.',
    },
    client: 'Unipol Academy',
    studio: 'Independent',
    role: { en: 'AI Pipeline Lead · Director', it: 'AI Pipeline Lead · Regia' },
    type: 'AI',
    description: {
      en: 'Full-AI miniseries. A complete pipeline from script to final frames: character design, environments, starting frames, direction and video generation. Every craft step orchestrated with AI tools, with editorial control kept end-to-end.',
      it: "Miniserie full-AI. Una pipeline completa dalla sceneggiatura ai frame finali: character design, ambienti, frame di partenza, regia e generazione video. Ogni passaggio creativo orchestrato con strumenti AI, mantenendo il controllo editoriale end-to-end.",
    },
    responsibilities: {
      en: [
        'Character design from the script',
        'Environments and world building',
        'Starting frames and shot composition',
        'Direction across each scene',
        'Video generation and final assembly',
      ],
      it: [
        'Character design a partire dalla sceneggiatura',
        'Ambienti e world building',
        'Frame di partenza e composizione delle inquadrature',
        'Regia per ogni scena',
        'Generazione video e montaggio finale',
      ],
    },
    cover: '/mission-map.webp',
    toolIds: ['comfyui', 'google-flow', 'higgsfield', 'openart', 'chatgpt', 'claude', 'perplexity'],
  },
  {
    slug: 'pupstruction',
    title: 'Pupstruction',
    tagline: { en: "It's Pupstruction time!", it: 'È ora di Pupstruction!' },
    client: 'Disney Junior',
    studio: 'Rainbow CGI',
    role: { en: 'Conforming Editor / Assistant Editor', it: 'Conforming Editor / Assistant Editor' },
    type: 'CGI',
    description: {
      en: 'Pupstruction is the latest show I worked on, across all three seasons. I handled the preparation of materials for the animation team, tracked the production workflow, and set up all internal reviews from blocking to compositing. I also managed the final deliveries for the client.',
      it: 'Pupstruction è la serie più recente su cui ho lavorato, per tutte e tre le stagioni. Ho gestito la preparazione dei materiali per il team di animazione, seguito il workflow di produzione e organizzato tutte le review interne dal blocking al compositing. Ho curato anche le consegne finali al cliente.',
    },
    responsibilities: {
      en: [
        'Asset preparation for the animation team',
        'Production workflow tracking',
        'Internal reviews from blocking to compositing',
        'Final delivery to client',
      ],
      it: [
        'Preparazione asset per il team di animazione',
        'Tracking del workflow di produzione',
        'Review interne dal blocking al compositing',
        'Consegna finale al cliente',
      ],
    },
    cover: '/pupstruction.webp',
    links: {
      rbw: 'https://www.rbw-cgi.it/it/serie-tv/pupstruction/',
      youtube: 'https://www.youtube.com/watch?v=wP3v5rd8oK0',
    },
  },
  {
    slug: 'gormiti-the-new-era',
    title: 'Gormiti: The New Era',
    client: 'Rainbow',
    studio: 'Rainbow CGI',
    role: { en: 'Conforming & VFX Editor', it: 'Conforming & VFX Editor' },
    type: 'Live-action',
    description: {
      en: 'Gormiti: The New Era was the first live-action project I worked on. As a Conforming & VFX Editor, I prepared the plates for the VFX artists, assembled the review timelines, and collaborated with the online editors throughout the delivery process of each episode.',
      it: 'Gormiti: The New Era è stato il primo progetto live-action su cui ho lavorato. Come Conforming & VFX Editor ho preparato le plate per gli artisti VFX, assemblato le timeline di review e collaborato con gli online editor durante tutto il processo di consegna di ogni episodio.',
    },
    responsibilities: {
      en: [
        'Plate preparation for VFX artists',
        'Review timeline assembly',
        'Collaboration with online editors',
        'Episode delivery process',
      ],
      it: [
        'Preparazione delle plate per gli artisti VFX',
        'Assemblaggio delle timeline di review',
        'Collaborazione con gli online editor',
        'Processo di consegna degli episodi',
      ],
    },
    cover: '/gormiti-the-new-era.webp',
    links: {
      youtube: 'https://www.youtube.com/watch?v=mfqeMM8w8aA',
    },
  },
  {
    slug: 'superkitties',
    title: 'SuperKitties',
    client: 'Disney Junior',
    studio: 'Rainbow CGI',
    role: { en: 'Conforming Editor', it: 'Conforming Editor' },
    type: 'CGI',
    description: {
      en: 'I worked on SuperKitties as a Conforming Editor, directly tracking deliveries from the animation team, organizing internal reviews, and creating the episode timelines for lighting and compositing. I followed the process end-to-end, up to the final delivery to the client.',
      it: 'Su SuperKitties ho lavorato come Conforming Editor, seguendo direttamente le consegne dal team di animazione, organizzando le review interne e creando le timeline di episodio per lighting e compositing. Ho seguito il processo end-to-end fino alla consegna finale al cliente.',
    },
    responsibilities: {
      en: [
        'Tracking deliveries from the animation team',
        'Organizing internal reviews',
        'Episode timelines for lighting and compositing',
        'End-to-end process up to final client delivery',
      ],
      it: [
        'Tracking delle consegne dal team di animazione',
        'Organizzazione delle review interne',
        'Timeline di episodio per lighting e compositing',
        'Processo end-to-end fino alla consegna finale al cliente',
      ],
    },
    cover: '/superkitties.avif',
    links: {
      rbw: 'https://www.rbw-cgi.it/it/serie-tv/superkitties/',
      youtube: 'https://www.youtube.com/watch?v=lGDoLrsbTIY',
    },
  },
  {
    slug: 'blippi-wonders',
    title: 'Blippi Wonders',
    client: 'Moonbug',
    studio: 'Rainbow CGI',
    role: { en: 'Conforming Editor', it: 'Conforming Editor' },
    type: 'CGI',
    description: {
      en: 'While working on Blippi Wonders, I handled the animatic ingest, exported all individual scenes for the animation team, prepared the episode CSV files, built the animation timelines, and reviewed each pass, flagging errors when needed.',
      it: "Su Blippi Wonders mi sono occupato dell'ingest degli animatic, dell'export di tutte le scene per il team di animazione, della preparazione dei CSV degli episodi, della costruzione delle timeline di animazione e della review di ogni pass, segnalando gli errori quando necessario.",
    },
    responsibilities: {
      en: [
        'Animatic ingest',
        'Individual scene exports for animation team',
        'Episode CSV preparation',
        'Animation timelines',
        'Pass reviews and error flagging',
      ],
      it: [
        'Ingest degli animatic',
        'Export delle singole scene per il team di animazione',
        'Preparazione dei CSV di episodio',
        'Timeline di animazione',
        'Review dei pass e segnalazione errori',
      ],
    },
    cover: '/blippi-wonders.webp',
    links: {
      rbw: 'https://www.rbw-cgi.it/it/serie-tv/blippi-wonders/',
      youtube: 'https://www.youtube.com/watch?v=2hXBW3wGECw',
    },
  },
  {
    slug: 'puppy-dog-pals',
    title: 'Puppy Dog Pals',
    client: 'Disney',
    studio: 'Rainbow CGI',
    role: { en: 'Assistant Editor → Supervisor', it: 'Assistant Editor → Supervisor' },
    type: 'CGI',
    description: {
      en: 'Puppy Dog Pals was my first experience on a full-CGI production. I began as an assistant during Season 3 and eventually took on the supervision of the entire show in the later seasons. Throughout this project, I had the chance to work across every stage of a full-CGI pipeline, from early pre-production to final delivery.',
      it: 'Puppy Dog Pals è stata la mia prima esperienza su una produzione full-CGI. Sono partito come assistant nella stagione 3 e ho poi assunto la supervisione dell\'intera serie nelle stagioni successive. In questo progetto ho avuto l\'occasione di toccare ogni fase di una pipeline full-CGI, dalla pre-produzione iniziale fino alla consegna finale.',
    },
    responsibilities: {
      en: [
        'Assistant Editor during Season 3',
        'Show supervision in later seasons',
        'Full-CGI pipeline coverage',
        'Pre-production to final delivery',
      ],
      it: [
        'Assistant Editor durante la stagione 3',
        'Supervisione della serie nelle stagioni successive',
        'Copertura di tutta la pipeline full-CGI',
        'Dalla pre-produzione alla consegna finale',
      ],
    },
    cover: '/puppy-dog-pals.webp',
    links: {
      rbw: 'https://www.rbw-cgi.it/it/serie-tv/puppy-dog-pals/',
      youtube: 'https://www.youtube.com/watch?v=k9cZ-0JYEmQ',
    },
  },
  {
    slug: '44-cats',
    title: '44 Cats',
    client: 'Rainbow',
    studio: 'Rainbow CGI',
    role: { en: 'Conforming Editor', it: 'Conforming Editor' },
    type: 'CGI',
    description: {
      en: 'For 44 Cats, I worked side-by-side with the lighting and compositing departments, supporting their review workflows and conforming the episode timelines for final broadcast delivery.',
      it: "Su 44 Gatti ho lavorato fianco a fianco con i reparti lighting e compositing, supportando i loro workflow di review e conformando le timeline degli episodi per la consegna finale al broadcaster.",
    },
    responsibilities: {
      en: [
        'Side-by-side with lighting and compositing',
        'Review workflow support',
        'Episode timeline conforming',
        'Final broadcast delivery',
      ],
      it: [
        'Lavoro fianco a fianco con lighting e compositing',
        'Supporto ai workflow di review',
        'Conforming delle timeline di episodio',
        'Consegna finale al broadcaster',
      ],
    },
    cover: '/44-cats.webp',
    links: {
      rbw: 'https://www.rbw-cgi.it/it/serie-tv/44-gatti/',
      youtube: 'https://youtu.be/e_j72gFOsCA',
    },
  },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}
