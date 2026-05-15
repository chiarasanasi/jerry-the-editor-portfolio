import { useTranslation } from 'react-i18next'
import { tools, toolGroups } from '@/data/site'
import ToolBadge from '@/components/ui/ToolBadge'
import Reveal from '@/components/ui/Reveal'
import { cn } from '@/lib/cn'

type Props = {
  showHeading?: boolean
  className?: string
}

export default function ToolsSection({ showHeading = true, className }: Props) {
  const { t } = useTranslation()

  return (
    <section id="tools" className={cn('scroll-mt-28', className)}>
      {showHeading && (
        <Reveal childrenSelector="[data-anim]" stagger={0.06} fade={false}>
          <div className="mb-12 max-w-3xl">
            <p data-anim className="text-xs uppercase tracking-widest text-muted mb-3">{t('tools.label')}</p>
            <h2 data-anim className="text-5xl md:text-7xl font-black tracking-tight">{t('tools.heading')}</h2>
            <p data-anim className="mt-6 text-lg text-muted">
              {t('tools.description')}
            </p>
          </div>
        </Reveal>
      )}

      <div className="space-y-10">
        {toolGroups.map((group) => {
          const groupTools = tools.filter((tool) => group.categories.includes(tool.category))
          return (
            <div key={group.id}>
              <p className="text-xs uppercase tracking-widest text-muted mb-4 font-mono">
                {t(group.titleKey)}
              </p>
              <Reveal stagger={0.05} y={16} fade={false} className="flex flex-wrap gap-3">
                {groupTools.map((tool) => (
                  <ToolBadge key={tool.id} tool={tool} />
                ))}
              </Reveal>
            </div>
          )
        })}
      </div>
    </section>
  )
}
