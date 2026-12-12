import { ReactNode, useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { IconTile } from './ui'

type AccordionProps = {
  title: string
  subtitle?: string
  icon: ReactNode
  children: ReactNode
  defaultOpen?: boolean
}

/**
 * Collapsible section. Height animates with the grid 0fr -> 1fr technique,
 * so there is no measuring in JS and no jump when the content changes.
 */
export const Accordion = ({
  title,
  subtitle,
  icon,
  children,
  defaultOpen = false
}: AccordionProps) => {
  const [open, setOpen] = useState(defaultOpen)
  const contentId = useId()

  return (
    <div data-open={open} className="group/acc">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={contentId}
        className="group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition duration-200 ease-out hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <IconTile icon={icon} />
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-medium text-zinc-100">
            {title}
          </span>
          {subtitle && (
            <span className="block truncate text-xs text-zinc-500">
              {subtitle}
            </span>
          )}
        </span>
        <ChevronDown className="size-4 shrink-0 text-zinc-500 transition-transform duration-300 ease-out group-hover:text-zinc-300 group-data-[open=true]/acc:rotate-180" />
      </button>
      <div
        id={contentId}
        role="region"
        className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-out group-data-[open=true]/acc:grid-rows-[1fr]"
      >
        <div className="min-h-0 overflow-hidden">
          <div className="invisible -translate-y-1 pb-2 pt-1 opacity-0 transition-[opacity,transform,visibility] duration-300 ease-out group-data-[open=true]/acc:visible group-data-[open=true]/acc:translate-y-0 group-data-[open=true]/acc:opacity-100 group-data-[open=true]/acc:delay-100">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
