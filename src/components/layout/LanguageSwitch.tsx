import { useTranslation } from 'react-i18next'
import { SUPPORTED_LOCALES, type Locale } from '@/i18n'
import { cn } from '@/lib/cn'

type Props = {
  className?: string
}

export default function LanguageSwitch({ className }: Props) {
  const { i18n, t } = useTranslation()
  const current: Locale = i18n.language?.startsWith('it') ? 'it' : 'en'

  return (
    <div
      role="group"
      aria-label={t('language.label')}
      className={cn(
        'inline-flex items-center rounded-full bg-white/95 p-1 shadow-[var(--shadow-pill)] ring-1 ring-black/5 backdrop-blur-md',
        className,
      )}
    >
      {SUPPORTED_LOCALES.map((lng) => {
        const active = current === lng
        return (
          <button
            key={lng}
            type="button"
            onClick={() => void i18n.changeLanguage(lng)}
            aria-pressed={active}
            className={cn(
              'inline-flex items-center justify-center rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors',
              active ? 'bg-ink text-white' : 'text-ink/60 hover:text-ink',
            )}
          >
            {lng}
          </button>
        )
      })}
    </div>
  )
}
