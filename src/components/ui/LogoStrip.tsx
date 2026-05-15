import { useState } from 'react'
import { tools, type Tool } from '@/data/site'

function MarqueeItem({ tool }: { tool: Tool }) {
  const [errored, setErrored] = useState(false)
  const showLogo = Boolean(tool.logo) && !errored
  return (
    <span className="inline-flex items-center gap-4 shrink-0">
      <span
        className="inline-flex h-10 w-10 items-center justify-center rounded-full overflow-hidden"
        style={{ background: showLogo ? '#fff' : tool.brandColor }}
      >
        {showLogo ? (
          <img
            src={tool.logo!}
            alt=""
            className="h-7 w-7 object-contain"
            onError={() => setErrored(true)}
          />
        ) : (
          <span className="font-black text-white text-base">{tool.name[0]}</span>
        )}
      </span>
      <span className="text-2xl md:text-4xl font-black tracking-tight text-white whitespace-nowrap">
        {tool.name}
      </span>
    </span>
  )
}

export default function LogoStrip() {
  const items = [...tools, ...tools]

  return (
    <section
      className="bg-black text-white overflow-hidden"
      aria-label="Stefano's stack"
    >
      <div className="py-8 md:py-10">
        <div className="flex animate-marquee gap-12 md:gap-16 whitespace-nowrap">
          {items.map((tool, i) => (
            <MarqueeItem key={`${tool.id}-${i}`} tool={tool} />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 50s linear infinite;
          width: max-content;
        }
      `}</style>
    </section>
  )
}
