import { useTranslation } from 'react-i18next'
import { career } from '@/data/career'
import { useTr } from '@/lib/localized'
import Reveal from '@/components/ui/Reveal'

export default function Career() {
  const { t } = useTranslation()
  const tr = useTr()

  return (
    <section className="container-x pt-28 md:pt-48 pb-32">
      <Reveal immediate childrenSelector="[data-anim]" stagger={0.08}>
        <header className="mb-16 md:mb-24 max-w-3xl">
          <p data-anim className="text-xs uppercase tracking-widest text-muted mb-3">{t('career.label')}</p>
          <h1 data-anim className="text-6xl md:text-8xl font-black tracking-tight leading-[0.95]">
            {t('career.heading')}
          </h1>
          <p data-anim className="mt-8 text-lg md:text-xl text-muted">
            {t('career.intro')}
          </p>
        </header>
      </Reveal>

      <Reveal stagger={0.12} y={32} childrenSelector="li">
        <ol className="space-y-16 md:space-y-24 max-w-4xl">
          {career.map((c, i) => (
            <li key={i} className="grid gap-6 md:grid-cols-[140px_1fr] md:gap-12 items-start">
              <div className="font-mono text-sm">
                <p className="text-ink">{c.from}{c.to && ` — ${c.to}`}</p>
              </div>
              <div>
                <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-3">
                  {tr(c.role)}
                </h2>
                <p className="text-base md:text-lg text-muted mb-4">{tr(c.org)}</p>
                <p className="text-lg md:text-xl leading-relaxed">{tr(c.description)}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  )
}
