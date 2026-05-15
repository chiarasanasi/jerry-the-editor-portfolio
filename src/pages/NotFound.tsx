import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function NotFound() {
  const { t } = useTranslation()
  return (
    <section className="container-x pt-28 md:pt-48 pb-32 text-center">
      <p className="text-xs uppercase tracking-widest text-muted mb-6">{t('notFound.code')}</p>
      <h1 className="text-6xl md:text-9xl font-black tracking-tight">
        {t('notFound.title')}
      </h1>
      <p className="mt-8 text-lg text-muted max-w-md mx-auto">
        {t('notFound.description')}
      </p>
      <Link
        to="/"
        className="mt-10 inline-flex items-center rounded-full bg-ink text-white px-6 py-3 text-sm font-semibold hover:scale-[0.98] transition-transform"
      >
        {t('notFound.back')} →
      </Link>
    </section>
  )
}
