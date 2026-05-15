import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { site } from '@/data/site'
import { useTr } from '@/lib/localized'

export default function Footer() {
  const { t } = useTranslation()
  const tr = useTr()

  return (
    <footer className="bg-black text-white">
      <div className="container-x py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <h2 className="text-5xl md:text-7xl font-black leading-[0.95] tracking-tight text-white">
              {t('footer.cta')}
            </h2>
            <p className="mt-6 text-white/70 max-w-md">
              {tr(site.bio.short)}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-white/50 mb-4">{t('footer.contact')}</p>
            <ul className="space-y-2 text-base">
              <li>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="hover:text-accent transition-colors"
                >
                  {site.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${site.contact.phone.replace(/\s/g, '')}`}
                  className="hover:text-accent transition-colors"
                >
                  {site.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={site.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-white/50 mb-4">{t('footer.pages')}</p>
            <ul className="space-y-2 text-base">
              <li><Link to="/" className="hover:text-accent transition-colors">{t('nav.home')}</Link></li>
              <li><Link to="/work" className="hover:text-accent transition-colors">{t('nav.work')}</Link></li>
              <li><Link to="/career" className="hover:text-accent transition-colors">{t('nav.career')}</Link></li>
              <li><Link to="/contact" className="hover:text-accent transition-colors">{t('nav.contact')}</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-xs text-white/40 font-mono">
          <p>© {new Date().getFullYear()} {site.name}.</p>
          <p>{tr(site.role)}.</p>
          <p className="text-white/30">{t('footer.credits')}</p>
        </div>
      </div>
    </footer>
  )
}
