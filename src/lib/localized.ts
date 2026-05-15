import { useTranslation } from 'react-i18next'
import type { Locale } from '@/i18n'

export type LocalizedString = Record<Locale, string>
export type LocalizedArray = Record<Locale, readonly string[]>

export function useLocale(): Locale {
  const { i18n } = useTranslation()
  return i18n.language?.startsWith('it') ? 'it' : 'en'
}

export function useTr() {
  const locale = useLocale()
  function tr(value: LocalizedString): string
  function tr(value: LocalizedArray): readonly string[]
  function tr(value: LocalizedString | LocalizedArray): string | readonly string[] {
    return value[locale]
  }
  return tr
}
