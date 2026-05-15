import type { LocalizedString } from '@/lib/localized'

export type ToolCategory = 'editing' | 'ai-image' | 'ai-video' | 'llm'

export type Tool = {
  id: string
  name: string
  category: ToolCategory
  brandColor: string
  logo?: string
}

export const tools: Tool[] = [
  { id: 'davinci-resolve', name: 'DaVinci Resolve', category: 'editing', brandColor: '#FF6347', logo: '/logos/davinci-resolve.svg' },
  { id: 'after-effects', name: 'After Effects', category: 'editing', brandColor: '#9999FF', logo: '/logos/after-effects.webp' },
  { id: 'audition', name: 'Audition', category: 'editing', brandColor: '#00C8C8', logo: '/logos/audition.webp' },
  { id: 'photoshop', name: 'Photoshop', category: 'editing', brandColor: '#31A8FF', logo: '/logos/photoshop.webp' },

  { id: 'comfyui', name: 'ComfyUI', category: 'ai-image', brandColor: '#FFD93D', logo: '/logos/comfyui.svg' },
  { id: 'openart', name: 'OpenArt', category: 'ai-image', brandColor: '#7C3AED', logo: '/logos/openart.svg' },

  { id: 'google-flow', name: 'Google Flow', category: 'ai-video', brandColor: '#4285F4', logo: '/logos/google-flow.svg' },
  { id: 'higgsfield', name: 'Higgsfield', category: 'ai-video', brandColor: '#0F0F0F', logo: '/logos/higgsfield.svg' },

  { id: 'chatgpt', name: 'ChatGPT', category: 'llm', brandColor: '#10A37F', logo: '/logos/openai.webp' },
  { id: 'claude', name: 'Claude', category: 'llm', brandColor: '#CC9544', logo: '/logos/claude.svg' },
  { id: 'perplexity', name: 'Perplexity', category: 'llm', brandColor: '#21808D', logo: '/logos/perplexity.svg' },
]

export function toolsByIds(ids: string[]): Tool[] {
  return ids
    .map((id) => tools.find((t) => t.id === id))
    .filter((t): t is Tool => Boolean(t))
}

export const toolGroups = [
  { id: 'editing', titleKey: 'tools.groups.editing', categories: ['editing'] as ToolCategory[] },
  { id: 'ai', titleKey: 'tools.groups.ai', categories: ['ai-image', 'ai-video'] as ToolCategory[] },
  { id: 'llm', titleKey: 'tools.groups.llm', categories: ['llm'] as ToolCategory[] },
]

import type { LocalizedArray as _LocalizedArray } from '@/lib/localized'

export const site = {
  name: 'Stefano Jerry Citrigno',
  shortName: 'Jerry',
  tagline: { en: "Hi, I'm Jerry", it: 'Ciao, sono Jerry' } as LocalizedString,
  role: {
    en: 'Conforming & VFX Editor · AI Pipeline',
    it: 'Conforming & VFX Editor · Pipeline AI',
  } as LocalizedString,
  location: 'Italy',

  bio: {
    short: {
      en: "I'm the friendly video editor next door. Editing isn't just my job, it's the thing I never get tired of.",
      it: "Sono il video editor amichevole della porta accanto. L'editing non è solo il mio lavoro, è la cosa di cui non mi stanco mai.",
    } as LocalizedString,
    long: {
      en: [
        "I'm the friendly video editor next door. Editing isn't just my job, it's the thing I never get tired of.",
        "Over the years I've worked on both low-budget and high-budget productions, from YouTube content to streaming platforms, from small local businesses to major entertainment studios.",
        "And I'm always ready for the next challenge.",
      ],
      it: [
        "Sono il video editor amichevole della porta accanto. L'editing non è solo il mio lavoro, è la cosa di cui non mi stanco mai.",
        "Negli anni ho lavorato su produzioni a basso e alto budget, da contenuti YouTube a piattaforme di streaming, da piccole realtà locali a grandi studi di intrattenimento.",
        "E sono sempre pronto per la prossima sfida.",
      ],
    } as _LocalizedArray,
  },

  contact: {
    email: 'citrigno.ste@gmail.com',
    phone: '+39 347 6640730',
    linkedin: 'https://www.linkedin.com/in/stefano-jerry-citrigno/',
  },
}
