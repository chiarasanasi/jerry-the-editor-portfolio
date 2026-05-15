export type Dictionary = {
  nav: {
    home: string
    work: string
    tools: string
    career: string
    contact: string
    primary: string
    mobilePrimary: string
    openMenu: string
    closeMenu: string
    logoAlt: string
  }
  language: { label: string }
  home: {
    heroSubtitle: string
    seeTheWork: string
    getInTouch: string
    whoAmI: string
    learnMore: string
    worksLabel: string
    worksTitle: string
    seeAll: string
  }
  tools: {
    label: string
    heading: string
    description: string
    groups: { editing: string; ai: string; llm: string }
  }
  work: { label: string; heading: string; subtitle: string }
  project: {
    overviewLabel: string
    overviewHeading: string
    roleLabel: string
    responsibilitiesLabel: string
    responsibilitiesHeading: string
    toolsLabel: string
    toolsHeading: string
    showreelLabel: string
    showreelHeading: string
    linksLabel: string
    linksHeading: string
    rainbowPage: string
    openYoutube: string
    nextLabel: string
    allWorks: string
  }
  career: { label: string; heading: string; intro: string }
  contact: {
    label: string
    heading: string
    description: string
    email: string
    phone: string
    linkedin: string
  }
  footer: { cta: string; contact: string; pages: string; credits: string }
  notFound: { code: string; title: string; description: string; back: string }
}

export const en: Dictionary = {
  nav: {
    home: 'Home',
    work: 'Work',
    tools: 'Tools',
    career: 'Career',
    contact: 'Get in touch',
    primary: 'Primary',
    mobilePrimary: 'Mobile primary',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    logoAlt: 'Jerry — home',
  },
  language: { label: 'Language' },
  home: {
    heroSubtitle:
      'Stefano "Jerry" Citrigno — pipeline editor for full-CGI and live-action productions, plus a full AI pipeline.',
    seeTheWork: 'See the work',
    getInTouch: 'Get in touch',
    whoAmI: 'Who am I',
    learnMore: 'Learn more about my journey',
    worksLabel: 'My Works',
    worksTitle: "A look at the shows I've been a part of.",
    seeAll: 'See all',
  },
  tools: {
    label: 'Tools',
    heading: 'The kit I work with.',
    description:
      'Editing & post on industry-standard tools, plus a full AI pipeline for image, video and reasoning.',
    groups: {
      editing: 'Editing & Post',
      ai: 'AI Pipeline',
      llm: 'LLMs',
    },
  },
  work: {
    label: 'Portfolio',
    heading: 'My Works',
    subtitle: "A look at the shows I've been a part of.",
  },
  project: {
    overviewLabel: 'Overview',
    overviewHeading: 'About {{title}}',
    roleLabel: 'My Role',
    responsibilitiesLabel: 'What I did',
    responsibilitiesHeading: 'Responsibilities',
    toolsLabel: 'Tools',
    toolsHeading: 'What I used',
    showreelLabel: 'Showreel',
    showreelHeading: 'Watch it',
    linksLabel: 'Links',
    linksHeading: 'Read more',
    rainbowPage: 'Rainbow CGI page',
    openYoutube: 'Open on YouTube',
    nextLabel: 'Next',
    allWorks: 'All works',
  },
  career: {
    label: 'My Career',
    heading: 'From storytelling to pipeline.',
    intro:
      "My journey started in 2013 and is still going. Here's how it unfolded.",
  },
  contact: {
    label: 'Get in touch',
    heading: "Let's work together.",
    description:
      "Whether it's a series, a one-off, or a pipeline you need help shaping — drop a line and I'll get back.",
    email: 'Email',
    phone: 'Phone',
    linkedin: 'LinkedIn',
  },
  footer: {
    cta: "Let's build the next one together.",
    contact: 'Contact',
    pages: 'Pages',
    credits: 'Designed & built by Chiara Sanasi',
  },
  notFound: {
    code: '404',
    title: 'Cut.',
    description: "That page doesn't exist in this edit.",
    back: 'Back to home',
  },
}
