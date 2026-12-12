import { ReactNode } from 'react'
import { X } from 'lucide-react'
import { IconButton, glass } from './ui'
import { classNames } from '../utils'

type DetailPanelProps = {
  open: boolean
  title: string
  subtitle: string
  onClose: () => void
  children: ReactNode
}

/**
 * Left-hand panel for Timeline / Skills. It stays mounted and animates with
 * transform + opacity only (no width changes, so the content never reflows).
 * `visibility` is part of the transition, so a closed panel leaves the tab order.
 */
export const DetailPanel = ({
  open,
  title,
  subtitle,
  onClose,
  children
}: DetailPanelProps) => (
  <section
    data-open={open}
    aria-label={title}
    aria-hidden={!open}
    className={classNames(
      glass,
      'invisible fixed inset-0 z-30 flex -translate-x-6 flex-col overflow-hidden opacity-0 transition-[transform,opacity,visibility] duration-500 ease-out',
      'data-[open=true]:visible data-[open=true]:translate-x-0 data-[open=true]:opacity-100',
      'md:inset-y-3 md:left-3 md:right-auto md:w-[380px] md:rounded-2xl lg:w-[440px]'
    )}
  >
    <header className="flex items-center gap-3 border-b border-white/[0.06] px-5 py-4">
      <div className="min-w-0 flex-1">
        <h2 className="text-base font-semibold tracking-tight text-white">
          {title}
        </h2>
        <p className="text-xs text-zinc-500">{subtitle}</p>
      </div>
      <IconButton onClick={onClose} aria-label={`Close ${title}`}>
        <X className="size-5" />
      </IconButton>
    </header>
    <div className="flex-1 overflow-y-auto overscroll-contain">{children}</div>
  </section>
)
