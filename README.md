# Jerry the Editor — Portfolio

Custom portfolio site for **Stefano "Jerry" Citrigno** — Conforming & VFX Editor and AI pipeline lead.

Designed & built by **Chiara Sanasi**.

## Stack

- **Vite** + **React 19** + **TypeScript**
- **Tailwind CSS v4** (with `@tailwindcss/vite`)
- **GSAP** + ScrollTrigger for scroll-reveal animations
- **Lenis** for smooth scroll
- **React Router 7** (SPA, single bundle)
- **i18next** + react-i18next + browser-languagedetector (EN / IT)
- **Lucide React** for icons

Deployed on **Netlify** (`public/_redirects` handles SPA fallback).

## Pages

- `/` Home — hero, tools stack, work selection
- `/work` Full project list
- `/project/:slug` Individual project page (sticky sidebar, scroll-spy)
- `/career` Timeline 2013 → present
- `/contact` Contact card

## Project structure

```
src/
├── App.tsx              # Router
├── main.tsx             # Bootstrap + BrowserRouter + i18n
├── i18n.ts              # i18next config + <html lang> sync
├── index.css            # Tailwind v4 + design tokens (@theme)
├── data/
│   ├── site.ts          # Bio, contact, tools, tool groups
│   ├── projects.ts      # 7 projects (LocalizedString fields)
│   └── career.ts        # Career timeline (localized)
├── locales/
│   ├── en.ts            # UI strings — typed Dictionary
│   └── it.ts            # UI strings — Italian
├── lib/
│   ├── cn.ts            # className merger
│   ├── gsap.ts          # ScrollTrigger registration
│   └── localized.ts     # LocalizedString + useTr() hook
├── hooks/
│   └── useLenis.ts      # Lenis lifecycle + getLenis() global accessor
├── components/
│   ├── layout/          # Layout, PillNav, Footer, LanguageSwitch
│   ├── sections/        # ToolsSection
│   └── ui/              # ToolBadge, LogoStrip, Reveal, Tag
└── pages/               # Home, Work, Project, Career, Contact, NotFound
```

## Scripts

```bash
npm run dev       # Vite dev server (port 5173)
npm run build     # tsc -b && vite build (outputs ./dist)
npm run preview   # serve built site locally
npm run lint      # ESLint
```

## Image tooling (`/scripts`)

Python utilities (require `Pillow`, `opencv-python`):

- `denoise_portrait.py` — non-local-means denoise of the portrait
- `pad_mission_map.py` — pads the Mission MAP cover to 3:4 with the brand bg
- `optimize_images.py` — resize covers to max 1200px + WebP recompress
- `optimize_logos.py` — resize tool logos to WebP @ 128px
- `generate_og.py` — generates `og-image.jpg` (1200×630) for social sharing
- `generate_favicon.py` — rounded white-bg favicon set (32 / 64 / 192 / 180)

```bash
pip install opencv-python pillow
python scripts/optimize_images.py
```

## Deploy

```bash
npm run build
# drag-and-drop ./dist into https://app.netlify.com/drop
```

The `public/_redirects` file ensures direct deep-link URLs (e.g. `/project/mission-map`) resolve via `index.html` on Netlify.

## License

All rights reserved by Stefano Jerry Citrigno (portfolio content) and Chiara Sanasi (design & implementation).
