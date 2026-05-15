import { useTranslation } from 'react-i18next'
import { site } from '@/data/site'
import Reveal from '@/components/ui/Reveal'

export default function Contact() {
  const { t } = useTranslation()
  return (
    <section className="container-x pt-28 md:pt-48 pb-32">
      <Reveal immediate childrenSelector="[data-anim]" stagger={0.08}>
        <header className="mb-16 md:mb-24 max-w-3xl">
          <p data-anim className="text-xs uppercase tracking-widest text-muted mb-3">{t('contact.label')}</p>
          <h1 data-anim className="text-6xl md:text-8xl font-black tracking-tight leading-[0.95]">
            {t('contact.heading')}
          </h1>
          <p data-anim className="mt-8 text-lg md:text-xl text-muted">
            {t('contact.description')}
          </p>
        </header>
      </Reveal>

      <Reveal stagger={0.1} y={28} className="grid gap-8 md:grid-cols-3 max-w-4xl">
        <a
          href={`mailto:${site.contact.email}`}
          className="group block p-8 rounded-3xl bg-bg-soft hover:bg-accent transition-colors"
        >
          <p className="text-xs uppercase tracking-widest text-muted group-hover:text-ink mb-4">{t('contact.email')}</p>
          <p className="text-2xl md:text-3xl font-black break-all">{site.contact.email}</p>
        </a>

        <a
          href={`tel:${site.contact.phone.replace(/\s/g, '')}`}
          className="group block p-8 rounded-3xl bg-bg-soft hover:bg-accent transition-colors"
        >
          <p className="text-xs uppercase tracking-widest text-muted group-hover:text-ink mb-4">{t('contact.phone')}</p>
          <p className="text-2xl md:text-3xl font-black">{site.contact.phone}</p>
        </a>

        <a
          href={site.contact.linkedin}
          target="_blank"
          rel="noreferrer"
          className="group block p-8 rounded-3xl bg-bg-soft hover:bg-accent transition-colors"
        >
          <p className="text-xs uppercase tracking-widest text-muted group-hover:text-ink mb-4">{t('contact.linkedin')}</p>
          <p className="text-2xl md:text-3xl font-black">/stefano-jerry-citrigno</p>
        </a>
      </Reveal>
    </section>
  )
}
