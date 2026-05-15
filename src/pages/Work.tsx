import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { projects } from '@/data/projects'
import { useTr } from '@/lib/localized'
import Tag from '@/components/ui/Tag'
import Reveal from '@/components/ui/Reveal'

export default function Work() {
  const { t } = useTranslation()
  const tr = useTr()

  return (
    <section className="container-x pt-28 md:pt-48 pb-32">
      <Reveal immediate childrenSelector="[data-anim]" stagger={0.08}>
        <header className="mb-16">
          <p data-anim className="text-xs uppercase tracking-widest text-muted mb-3">{t('work.label')}</p>
          <h1 data-anim className="text-6xl md:text-8xl font-black tracking-tight">{t('work.heading')}</h1>
          <p data-anim className="mt-6 max-w-xl text-lg text-muted">
            {t('work.subtitle')}
          </p>
        </header>
      </Reveal>

      <Reveal stagger={0.08} y={24} childrenSelector="li">
        <ul className="divide-y divide-line border-y border-line">
          {projects.map((p, i) => (
            <li key={p.slug}>
              <Link
                to={`/project/${p.slug}`}
                className="group flex items-baseline gap-6 md:gap-10 py-8 md:py-12 hover:bg-bg-soft transition-colors"
              >
                <span className="font-mono text-sm text-muted w-10 shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex-1">
                  <div className="flex items-baseline flex-wrap gap-x-4 gap-y-2">
                    <h2 className="text-4xl md:text-6xl font-black tracking-tight group-hover:text-accent-ink transition-colors">
                      {p.title}
                    </h2>
                    <Tag variant="outline">{p.type}</Tag>
                  </div>
                  <p className="mt-3 text-base md:text-lg text-muted">
                    {tr(p.role)} · {p.client} · {p.studio}
                  </p>
                </div>
                <span className="hidden md:inline-block font-mono text-sm shrink-0 group-hover:translate-x-2 transition-transform">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
