import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Props = {
  children: ReactNode
  variant?: 'accent' | 'dark' | 'outline'
  className?: string
}

export default function Tag({ children, variant = 'accent', className }: Props) {
  const styles = {
    accent: 'bg-accent text-accent-ink',
    dark: 'bg-ink text-white',
    outline: 'bg-transparent text-ink ring-1 ring-ink',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider',
        styles[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
