import { ComponentPropsWithoutRef, CSSProperties, ReactNode } from 'react'
import { classNames } from '../utils'

/** Frosted-glass surface shared by the sidebar and the detail panel. */
export const glass =
  'border border-white/10 bg-zinc-950/70 shadow-panel backdrop-blur-2xl backdrop-saturate-150'

/** Staggered entrance: pass the item's index to offset its animation. */
export const stagger = (
  index: number,
  step = 45,
  base = 120
): CSSProperties => ({
  animationDelay: `${base + index * step}ms`
})

export const IconButton = ({
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<'button'>) => (
  <button
    type="button"
    className={classNames(
      'grid size-9 shrink-0 place-items-center rounded-full text-zinc-300 transition duration-200 ease-out hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent active:scale-95',
      className
    )}
    {...props}
  >
    {children}
  </button>
)

export const SectionLabel = ({
  children,
  className,
  style
}: {
  children: ReactNode
  className?: string
  style?: CSSProperties
}) => (
  <h2
    style={style}
    className={classNames(
      'px-3 pb-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500',
      className
    )}
  >
    {children}
  </h2>
)

/** Small square that frames an icon or favicon consistently. */
export const IconTile = ({
  src,
  icon,
  alt = ''
}: {
  src?: string
  icon?: ReactNode
  alt?: string
}) => (
  <span className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-lg bg-white/[0.06] text-zinc-300 ring-1 ring-inset ring-white/10 transition duration-300 ease-out group-hover:bg-white/10 group-hover:text-accent">
    {src ? (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="size-6 rounded object-cover opacity-80 grayscale transition duration-300 ease-out group-hover:opacity-100 group-hover:grayscale-0"
      />
    ) : (
      icon
    )}
  </span>
)
