import { useEffect, useRef, type ReactNode } from 'react'
import { gsap } from '@/lib/gsap'

type Props = {
  children: ReactNode
  y?: number
  delay?: number
  duration?: number
  stagger?: number
  childrenSelector?: string
  immediate?: boolean
  fade?: boolean
  className?: string
}

export default function Reveal({
  children,
  y = 28,
  delay = 0,
  duration = 0.9,
  stagger,
  childrenSelector,
  immediate = false,
  fade = true,
  className,
}: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const targets: Element[] | Element = childrenSelector
      ? Array.from(el.querySelectorAll(childrenSelector))
      : stagger
      ? Array.from(el.children)
      : el

    if (Array.isArray(targets) && targets.length === 0) return

    const ctx = gsap.context(() => {
      const fromProps: gsap.TweenVars = {
        y,
        duration,
        delay,
        stagger: stagger ?? 0,
        ease: 'power3.out',
        scrollTrigger: immediate
          ? undefined
          : {
              trigger: el,
              start: 'top 85%',
              once: true,
            },
      }
      if (fade) fromProps.opacity = 0
      gsap.from(targets, fromProps)
    }, el)

    return () => ctx.revert()
  }, [y, delay, duration, stagger, childrenSelector, immediate, fade])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
