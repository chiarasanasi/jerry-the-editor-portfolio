import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import PillNav from '@/components/layout/PillNav'
import Footer from '@/components/layout/Footer'
import { useLenis, getLenis } from '@/hooks/useLenis'

export default function Layout() {
  const { pathname, hash } = useLocation()

  useLenis()

  useEffect(() => {
    // wait one frame so the new page DOM is mounted before scrolling
    const id = window.requestAnimationFrame(() => {
      const lenis = getLenis()

      if (hash) {
        const el = document.getElementById(hash.slice(1))
        if (el) {
          if (lenis) {
            lenis.scrollTo(el, { offset: -100, duration: 1.2 })
          } else {
            el.scrollIntoView({ behavior: 'smooth' })
          }
          return
        }
      }

      if (lenis) {
        lenis.scrollTo(0, { immediate: true })
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
    })
    return () => window.cancelAnimationFrame(id)
  }, [pathname, hash])

  return (
    <div className="min-h-screen bg-bg text-ink">
      <PillNav />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
