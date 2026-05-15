import { useParams, Link, Navigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Target, IdCard, ListChecks, PlayCircle, Link2, ArrowRight, Wrench } from 'lucide-react'
import { getProjectBySlug, projects } from '@/data/projects'
import { toolsByIds } from '@/data/site'
import { useTr } from '@/lib/localized'
import Tag from '@/components/ui/Tag'
import Reveal from '@/components/ui/Reveal'
import ToolBadge from '@/components/ui/ToolBadge'
import { cn } from '@/lib/cn'

function youtubeIdFrom(url?: string): string | null {
  if (!url) return null
  const m = url.match(/(?:v=|youtu\.be\/)([\w-]{11})/)
  return m ? m[1] : null
}

const sidebarItems = [
  { id: 'overview', labelKey: 'project.overviewLabel', Icon: Target },
  { id: 'role', labelKey: 'project.roleLabel', Icon: IdCard },
  { id: 'responsibilities', labelKey: 'project.responsibilitiesLabel', Icon: ListChecks },
  { id: 'tools', labelKey: 'project.toolsLabel', Icon: Wrench },
  { id: 'video', labelKey: 'project.showreelLabel', Icon: PlayCircle },
  { id: 'links', labelKey: 'project.linksLabel', Icon: Link2 },
] as const

function useActiveSection(ids: ReadonlyArray<string>): string {
  const [active, setActive] = useState<string>(ids[0] ?? '')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) {
          setActive(visible[0].target.id)
        }
      },
      { rootMargin: '-40% 0px -40% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] },
    )

    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [ids])

  return active
}

export default function Project() {
  const { slug } = useParams()
  const project = slug ? getProjectBySlug(slug) : undefined
  const { t } = useTranslation()
  const tr = useTr()

  const itemIds = sidebarItems.map((i) => i.id)
  const active = useActiveSection(itemIds)

  if (!project) {
    return <Navigate to="/work" replace />
  }

  const ytId = youtubeIdFrom(project.links?.youtube)
  const projectTools = project.toolIds ? toolsByIds(project.toolIds) : []
  const hasLinks = Boolean(project.links?.rbw || project.links?.youtube)
  const idx = projects.findIndex((p) => p.slug === project.slug)
  const next = projects[(idx + 1) % projects.length]

  const visibleSidebar = sidebarItems.filter(({ id }) => {
    if (id === 'tools') return projectTools.length > 0
    if (id === 'video') return Boolean(ytId)
    if (id === 'links') return hasLinks
    return true
  })

  return (
    <article className="container-x pt-28 md:pt-48 pb-32">
      {/* Header */}
      <Reveal immediate childrenSelector="[data-anim]" stagger={0.08}>
        <header className="mb-16 md:mb-24">
          <div data-anim className="flex flex-wrap items-center gap-3 mb-6">
            <Tag variant="accent">{project.type}</Tag>
            <Tag variant="outline">{project.client}</Tag>
          </div>
          <h1 data-anim className="text-5xl md:text-8xl font-black tracking-tight leading-[0.95]">
            {project.title}
          </h1>
          {project.tagline && (
            <p data-anim className="mt-6 text-xl md:text-2xl text-muted italic">
              {tr(project.tagline)}
            </p>
          )}
        </header>
      </Reveal>

      <div className="grid gap-12 md:gap-20 md:grid-cols-[260px_1fr]">
        {/* Sticky sidebar with icons */}
        <aside className="hidden md:block">
          <nav className="sticky top-28 space-y-3" aria-label="Section navigation">
            {visibleSidebar.map(({ id, labelKey, Icon }) => {
              const isActive = active === id
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  className={cn(
                    'group flex items-center gap-4 py-2 transition-colors duration-300',
                    isActive ? 'text-ink' : 'text-muted hover:text-ink',
                  )}
                >
                  <span
                    className={cn(
                      'inline-flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300',
                      isActive
                        ? 'bg-accent text-accent-ink'
                        : 'bg-transparent text-current group-hover:scale-110 group-hover:-translate-y-0.5',
                    )}
                  >
                    <Icon size={20} strokeWidth={2} />
                  </span>
                  <span
                    className={cn(
                      'text-lg font-semibold transition-transform duration-300',
                      isActive ? 'translate-x-0' : 'group-hover:translate-x-1',
                    )}
                  >
                    {t(labelKey)}
                  </span>
                </a>
              )
            })}
            <div className="pt-6 mt-4 border-t border-line">
              <Link
                to="/work"
                className="flex items-center gap-3 py-2 text-sm font-mono text-muted hover:text-ink transition-colors"
              >
                ← {t('project.allWorks')}
              </Link>
            </div>
          </nav>
        </aside>

        {/* Content */}
        <div className="space-y-24 max-w-3xl">
          <section id="overview" className="scroll-mt-32">
            <p className="text-xs uppercase tracking-widest text-muted mb-3">{t('project.overviewLabel')}</p>
            <h2 className="text-3xl md:text-5xl font-black mb-6">{t('project.overviewHeading', { title: project.title })}</h2>
            <p className="text-lg md:text-xl leading-relaxed text-ink">
              {tr(project.description)}
            </p>
          </section>

          <section id="role" className="scroll-mt-32">
            <p className="text-xs uppercase tracking-widest text-muted mb-3">{t('project.roleLabel')}</p>
            <h2 className="text-3xl md:text-5xl font-black mb-6">{tr(project.role)}</h2>
            <p className="text-base md:text-lg text-muted">
              {project.studio} → {project.client}
            </p>
          </section>

          <section id="responsibilities" className="scroll-mt-32">
            <p className="text-xs uppercase tracking-widest text-muted mb-3">{t('project.responsibilitiesLabel')}</p>
            <h2 className="text-3xl md:text-5xl font-black mb-8">{t('project.responsibilitiesHeading')}</h2>
            <Reveal stagger={0.08} y={20} childrenSelector="li">
              <ul className="space-y-4">
                {tr(project.responsibilities).map((r, i) => (
                  <li key={i} className="flex gap-4 items-baseline">
                    <span className="font-mono text-sm text-muted shrink-0 w-8">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-lg md:text-xl">{r}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </section>

          {projectTools.length > 0 && (
            <section id="tools" className="scroll-mt-32">
              <p className="text-xs uppercase tracking-widest text-muted mb-3">{t('project.toolsLabel')}</p>
              <h2 className="text-3xl md:text-5xl font-black mb-8">{t('project.toolsHeading')}</h2>
              <Reveal stagger={0.05} y={16} fade={false} className="flex flex-wrap gap-3">
                {projectTools.map((tool) => (
                  <ToolBadge key={tool.id} tool={tool} />
                ))}
              </Reveal>
            </section>
          )}

          {ytId && (
            <section id="video" className="scroll-mt-32">
              <p className="text-xs uppercase tracking-widest text-muted mb-3">{t('project.showreelLabel')}</p>
              <h2 className="text-3xl md:text-5xl font-black mb-8">{t('project.showreelHeading')}</h2>
              <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${ytId}?rel=0&modestbranding=1`}
                  title={project.title}
                  className="absolute inset-0 h-full w-full"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </section>
          )}

          {hasLinks && (
            <section id="links" className="scroll-mt-32">
              <p className="text-xs uppercase tracking-widest text-muted mb-3">{t('project.linksLabel')}</p>
              <h2 className="text-3xl md:text-5xl font-black mb-8">{t('project.linksHeading')}</h2>
              <ul className="space-y-3">
                {project.links?.rbw && (
                  <li>
                    <a
                      href={project.links.rbw}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-lg underline underline-offset-4 hover:decoration-accent"
                    >
                      {t('project.rainbowPage')} <ArrowRight size={16} />
                    </a>
                  </li>
                )}
                {project.links?.youtube && (
                  <li>
                    <a
                      href={project.links.youtube}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-lg underline underline-offset-4 hover:decoration-accent"
                    >
                      {t('project.openYoutube')} <ArrowRight size={16} />
                    </a>
                  </li>
                )}
              </ul>
            </section>
          )}

          {/* Next project */}
          <section className="pt-12 border-t border-line">
            <p className="text-xs uppercase tracking-widest text-muted mb-3">{t('project.nextLabel')}</p>
            <Link
              to={`/project/${next.slug}`}
              className="group inline-flex items-baseline gap-4"
            >
              <h2 className="text-4xl md:text-6xl font-black transition-colors">
                {next.title}
              </h2>
              <ArrowRight
                size={32}
                className="transition-transform duration-300 group-hover:translate-x-2"
              />
            </Link>
          </section>
        </div>
      </div>
    </article>
  )
}
