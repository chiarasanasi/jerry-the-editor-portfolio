import { useState } from 'react'
import type { Tool } from '@/data/site'
import { cn } from '@/lib/cn'

type Props = {
  tool: Tool
  size?: 'sm' | 'md'
  className?: string
}

export default function ToolBadge({ tool, size = 'md', className }: Props) {
  const [errored, setErrored] = useState(false)
  const showLogo = Boolean(tool.logo) && !errored

  const sizeCls =
    size === 'sm'
      ? 'gap-2 px-3 py-2 text-sm'
      : 'gap-3 px-4 py-3 text-base'
  const iconCls =
    size === 'sm' ? 'h-7 w-7' : 'h-9 w-9'
  const innerImgCls =
    size === 'sm' ? 'h-5 w-5' : 'h-6 w-6'

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full bg-white ring-1 ring-line transition-all duration-300',
        'hover:-translate-y-0.5 hover:shadow-[var(--shadow-pill)]',
        sizeCls,
        className,
      )}
    >
      <span
        className={cn(
          'inline-flex items-center justify-center rounded-full overflow-hidden',
          iconCls,
        )}
        style={{
          background: showLogo ? '#fff' : tool.brandColor,
        }}
      >
        {showLogo ? (
          <img
            src={tool.logo!}
            alt=""
            className={cn('object-contain', innerImgCls)}
            onError={() => setErrored(true)}
          />
        ) : (
          <span className="font-black text-white text-sm">
            {tool.name[0]}
          </span>
        )}
      </span>
      <span className="font-semibold text-ink">{tool.name}</span>
    </span>
  )
}
