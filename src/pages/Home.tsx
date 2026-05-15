import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { site } from '@/data/site'
import { projects } from '@/data/projects'
import { useTr } from '@/lib/localized'
import LogoStrip from '@/components/ui/LogoStrip'
import Tag from '@/components/ui/Tag'
import Reveal from '@/components/ui/Reveal'
import ToolsSection from '@/components/sections/ToolsSection'

export default function Home() {
  const { t } = useTranslation()
  const tr = useTr()
  const selection = projects.slice(0, 4)

  return (
    <>
      {/* Hero */}
      <section className="container-x pt-28 md:pt-48 pb-24 md:pb-32">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr] items-end">
          <Reveal immediate stagger={0.08} childrenSelector="[data-anim]">
            <div data-anim>
              <Tag variant="dark" className="mb-8">{tr(site.role)}</Tag>
            </div>
            <h1 data-anim className="text-[clamp(4rem,11vw,11rem)] font-black leading-[0.9] tracking-tight">
              {tr(site.tagline).split(' ').map((w, i) => (
                <span key={i} className="inline-block mr-[0.15em]">{w}</span>
              ))}
            </h1>
            <p data-anim className="mt-8 text-lg md:text-xl text-muted max-w-xl">
              {t('home.heroSubtitle')}
            </p>
            <div data-anim className="mt-10 flex flex-wrap gap-3">
              <Link
                to="/work"
                className="inline-flex items-center rounded-full bg-accent text-accent-ink px-6 py-3 text-sm font-semibold hover:scale-[0.98] transition-transform"
              >
                {t('home.seeTheWork')} →
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center rounded-full bg-ink text-white px-6 py-3 text-sm font-semibold hover:scale-[0.98] transition-transform"
              >
                {t('home.getInTouch')}
              </Link>
            </div>
          </Reveal>

          <Reveal immediate delay={0.15}>
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-bg-soft">
              <img
                src="/jerry-portrait.jpg"
                alt={site.name}
                className="absolute inset-0 h-full w-full object-cover grayscale"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Logo marquee */}
      <LogoStrip />

      {/* Who am I */}
      <Reveal childrenSelector="[data-anim]" stagger={0.1}>
        <section className="container-x py-24 md:py-36">
          <div className="grid gap-12 md:grid-cols-[1fr_1.4fr] items-start">
            <p data-anim className="text-xs uppercase tracking-widest text-muted">{t('home.whoAmI')}</p>
            <div data-anim className="space-y-6 text-xl md:text-2xl leading-relaxed">
              {tr(site.bio.long).map((p, i) => (
                <p key={i} className={i === 0 ? 'font-semibold' : ''}>{p}</p>
              ))}
              <Link
                to="/career"
                className="inline-flex items-center mt-4 text-base font-semibold underline underline-offset-4 decoration-2 hover:decoration-accent"
              >
                {t('home.learnMore')} →
              </Link>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Tools */}
      <ToolsSection className="container-x py-24 md:py-32 border-t border-line" />

      {/* Work selection */}
      <section className="container-x py-24 md:py-32 border-t border-line">
        <Reveal childrenSelector="[data-anim]" stagger={0.06}>
          <div className="flex items-end justify-between mb-12">
            <div data-anim>
              <p className="text-xs uppercase tracking-widest text-muted mb-3">{t('home.worksLabel')}</p>
              <h2 className="text-5xl md:text-7xl font-black tracking-tight">{t('home.worksTitle')}</h2>
            </div>
            <Link to="/work" data-anim className="hidden md:inline-flex text-sm font-semibold underline underline-offset-4 hover:decoration-accent">
              {t('home.seeAll')} →
            </Link>
          </div>
        </Reveal>

        <Reveal stagger={0.08} y={36} className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {selection.map((p) => (
            <Link
              key={p.slug}
              to={`/project/${p.slug}`}
              className="group block"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-bg-soft">
                <img
                  src={p.cover}
                  alt={p.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute top-3 left-3">
                  <Tag variant="accent">{p.type}</Tag>
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-xl font-black leading-tight">{p.title}</h3>
                <p className="mt-1 text-xs text-muted font-mono">{p.client}</p>
              </div>
              <p className="mt-2 text-sm text-muted leading-snug">{tr(p.role)}</p>
            </Link>
          ))}
        </Reveal>
      </section>
    </>
  )
}
