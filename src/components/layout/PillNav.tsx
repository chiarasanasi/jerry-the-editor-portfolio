import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/cn'
import LanguageSwitch from '@/components/layout/LanguageSwitch'

type NavItem = {
  to: string
  labelKey: string
  match: 'exact' | 'prefix' | 'hash'
  hashId?: string
}

const links: NavItem[] = [
  { to: '/', labelKey: 'nav.home', match: 'exact' },
  { to: '/work', labelKey: 'nav.work', match: 'prefix' },
  { to: '/#tools', labelKey: 'nav.tools', match: 'hash', hashId: '#tools' },
  { to: '/career', labelKey: 'nav.career', match: 'prefix' },
  { to: '/contact', labelKey: 'nav.contact', match: 'prefix' },
]

function isActive(item: NavItem, pathname: string, hash: string): boolean {
  if (item.match === 'hash') return pathname === '/' && hash === item.hashId
  if (item.match === 'exact') return pathname === '/' && !hash
  return pathname === item.to || pathname.startsWith(`${item.to}/`)
}

export default function PillNav() {
  const { pathname, hash } = useLocation()
  const { t } = useTranslation()
  const currentLocation = `${pathname}${hash}`
  const [open, setOpen] = useState(false)
  const [lastLocation, setLastLocation] = useState(currentLocation)

  // Close mobile menu whenever the location changes — derived during render
  // (https://react.dev/learn/you-might-not-need-an-effect#adjusting-some-state-when-a-prop-changes)
  if (lastLocation !== currentLocation) {
    setLastLocation(currentLocation)
    setOpen(false)
  }

  return (
    <>
      {/* Desktop: centered pill + language switch top-right */}
      <header className="hidden md:flex fixed top-5 left-0 right-0 z-50 justify-center px-4 pointer-events-none">
        <nav
          className="pointer-events-auto flex items-center gap-2 rounded-full bg-white/95 px-3 py-3 shadow-[var(--shadow-pill)] backdrop-blur-md ring-1 ring-black/5"
          aria-label={t('nav.primary')}
        >
          <Link to="/" className="flex items-center pl-3 pr-2" aria-label={t('nav.logoAlt')}>
            <img
              src="/jerry_no_bg_clean.webp"
              alt=""
              className="h-10 w-10 object-contain"
            />
          </Link>
          <ul className="flex items-center gap-1">
            {links.map((l) => {
              const active = isActive(l, pathname, hash)
              return (
                <li key={l.labelKey}>
                  <Link
                    to={l.to}
                    className={cn(
                      'inline-flex items-center rounded-full px-6 py-3 text-base font-medium transition-colors',
                      active ? 'bg-ink text-white' : 'text-ink hover:bg-bg-soft',
                    )}
                  >
                    {t(l.labelKey)}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </header>

      <div className="hidden md:block fixed top-5 right-5 z-50">
        <LanguageSwitch />
      </div>

      {/* Mobile: logo top-left */}
      <Link
        to="/"
        aria-label={t('nav.logoAlt')}
        className="md:hidden fixed top-5 left-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-[var(--shadow-pill)] ring-1 ring-black/5 transition-transform active:scale-95"
      >
        <img
          src="/jerry_no_bg_clean.webp"
          alt=""
          className="h-10 w-10 object-contain"
        />
      </Link>

      {/* Mobile: hamburger + language switch + dropdown */}
      <div className="md:hidden fixed top-5 right-5 z-50 flex flex-col items-end">
        <div className="flex items-center gap-2">
          <LanguageSwitch />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? t('nav.closeMenu') : t('nav.openMenu')}
            aria-expanded={open}
            className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-[var(--shadow-pill)] ring-1 ring-black/5 transition-transform active:scale-95"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <nav
          className={cn(
            'mt-3 rounded-3xl bg-white shadow-[var(--shadow-pill)] ring-1 ring-black/5 p-3 min-w-[240px] origin-top-right transition-all duration-200',
            open
              ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
              : 'opacity-0 -translate-y-2 scale-95 pointer-events-none',
          )}
          aria-label={t('nav.mobilePrimary')}
          aria-hidden={!open}
        >
          <ul className="flex flex-col gap-1">
            {links.map((l) => {
              const active = isActive(l, pathname, hash)
              return (
                <li key={l.labelKey}>
                  <Link
                    to={l.to}
                    className={cn(
                      'block rounded-full px-5 py-3 text-base font-medium text-center transition-colors',
                      active ? 'bg-ink text-white' : 'text-ink hover:bg-bg-soft',
                    )}
                  >
                    {t(l.labelKey)}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </>
  )
}
