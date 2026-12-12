import { ReactNode } from 'react'
import {
  ArrowUpRight,
  Briefcase,
  CakeSlice,
  ChevronRight,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Twitter,
  Wrench,
  X
} from 'lucide-react'
import { Accordion } from './Accordion'
import { NPMLogo } from '../assets/npm_logo'
import { IconButton, IconTile, SectionLabel, glass, stagger } from './ui'
import { classNames } from '../utils'
import type { Tab } from '../App'

type SidebarProps = {
  tab: Tab | null
  onSelectTab: (tab: Tab | null) => void
  mobileOpen: boolean
  onMobileOpenChange: (open: boolean) => void
}

const Sidebar = ({
  tab,
  onSelectTab,
  mobileOpen,
  onMobileOpenChange
}: SidebarProps) => {
  const toggle = (t: Tab) => onSelectTab(tab === t ? null : t)

  return (
    <aside
      data-open={mobileOpen}
      aria-label="Profile"
      className={classNames(
        glass,
        // Mobile: full-screen sheet that slides in from the right.
        'invisible fixed inset-0 z-20 flex translate-x-full flex-col overflow-hidden transition-[transform,visibility] duration-500 ease-out data-[open=true]:visible data-[open=true]:translate-x-0',
        // Desktop: floating card, always visible.
        'md:visible md:inset-y-3 md:left-auto md:right-3 md:w-[340px] md:translate-x-0 md:animate-slide-in-right md:rounded-2xl'
      )}
    >
      <IconButton
        className="absolute right-3 top-3 z-10 md:hidden"
        onClick={() => onMobileOpenChange(false)}
        aria-label="Close menu"
      >
        <X className="size-5" />
      </IconButton>

      <div className="flex-1 overflow-y-auto overscroll-contain px-3 pb-4 pt-8">
        <Profile />

        <nav
          aria-label="Sections"
          className="mt-7 animate-fade-up space-y-1"
          style={stagger(4)}
        >
          <NavRow
            icon={<Briefcase className="size-[18px]" />}
            label="Timeline"
            hint="Work, study and milestones"
            active={tab === 'timeline'}
            onClick={() => toggle('timeline')}
          />
          <NavRow
            icon={<Wrench className="size-[18px]" />}
            label="Skills"
            hint="Languages, tools and platforms"
            active={tab === 'skills'}
            onClick={() => toggle('skills')}
          />
        </nav>

        <div className="mt-2 animate-fade-up" style={stagger(5)}>
          <Accordion
            title="What I'm working on"
            subtitle={WhatImWorkingOnData.map((i) => i.title).join(' · ')}
            icon={<CakeSlice className="size-[18px]" />}
          >
            <ul className="ml-[1.4rem] space-y-0.5 border-l border-white/10 pl-2">
              {WhatImWorkingOnData.map((item) => (
                <li key={item.title}>
                  <LinkRow {...item} compact />
                </li>
              ))}
            </ul>
          </Accordion>
        </div>

        <section
          aria-label="Projects"
          className="mt-6 animate-fade-up"
          style={stagger(6)}
        >
          <SectionLabel>Projects &amp; links</SectionLabel>
          <ul className="space-y-0.5">
            {ProjectsData.map((item, i) => (
              <li
                key={item.title}
                className="animate-fade-up"
                style={stagger(i, 40, 360)}
              >
                <LinkRow {...item} />
              </li>
            ))}
          </ul>
        </section>
      </div>

      <footer className="flex items-center justify-between border-t border-white/[0.06] px-6 py-3 font-mono text-[11px] text-zinc-500">
        <span>© {new Date().getFullYear()} Benjy Larcher</span>
        <a
          href="https://skybuds.benjylarcher.com"
          target="_blank"
          rel="noreferrer"
          className="transition-colors hover:text-zinc-200"
        >
          scene: SkyBuds ↗
        </a>
      </footer>
    </aside>
  )
}

export default Sidebar

const Profile = () => (
  <header className="flex flex-col items-center text-center">
    <div
      className="relative animate-fade-up rounded-full bg-gradient-to-br from-accent via-fuchsia-400/60 to-sky-300/60 p-[2px]"
      style={stagger(0)}
    >
      <img
        src="/benj.jpg"
        alt="Benjy Larcher"
        width={88}
        height={88}
        className="size-[88px] rounded-full bg-zinc-900 object-cover"
      />
    </div>
    <h1
      className="mt-4 animate-fade-up text-xl font-semibold tracking-tight text-white"
      style={stagger(1)}
    >
      Benjy Larcher
    </h1>
    <p
      className="mt-1 animate-fade-up text-sm text-zinc-400"
      style={stagger(2)}
    >
      Senior Full-Stack Software Engineer
    </p>
    <p
      className="mt-3 inline-flex animate-fade-up items-center gap-2 rounded-full bg-white/[0.06] px-3 py-1 text-xs text-zinc-300 ring-1 ring-inset ring-white/10"
      style={stagger(2)}
    >
      <span className="relative flex size-2">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
        <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
      </span>
      Currently building at Authi
    </p>
    <Socials />
  </header>
)

const socials: { label: string; href: string; icon: ReactNode }[] = [
  {
    label: 'X (Twitter)',
    href: 'https://x.com/benjythebee',
    icon: <Twitter className="size-4" />
  },
  {
    label: 'GitHub',
    href: 'https://github.com/Benjythebee',
    icon: <Github className="size-4" />
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/benjaminmclarcher/',
    icon: <Linkedin className="size-4" />
  },
  {
    label: 'npm',
    href: 'https://www.npmjs.com/~fayelure',
    icon: <NPMLogo className="size-3.5" />
  },
  {
    label: 'Email',
    href: 'mailto:jybenlarcher@gmail.com',
    icon: <Mail className="size-4" />
  }
]

const Socials = () => (
  <ul
    className="mt-5 flex animate-fade-up justify-center gap-1.5"
    style={stagger(3)}
  >
    {socials.map((s) => (
      <li key={s.label}>
        <a
          href={s.href}
          target="_blank"
          rel="noreferrer"
          aria-label={s.label}
          title={s.label}
          className="grid size-9 place-items-center rounded-full text-zinc-400 ring-1 ring-inset ring-white/10 transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-white/10 hover:text-white hover:ring-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          {s.icon}
        </a>
      </li>
    ))}
  </ul>
)

const NavRow = ({
  icon,
  label,
  hint,
  active,
  onClick
}: {
  icon: ReactNode
  label: string
  hint: string
  active: boolean
  onClick: () => void
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={active}
    data-active={active}
    className="group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition duration-200 ease-out hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent data-[active=true]:bg-accent-soft"
  >
    {/* Accent bar grows in from the middle, so the row never shifts. */}
    <span className="absolute inset-y-2 left-0 w-[3px] origin-center scale-y-0 rounded-full bg-accent transition-transform duration-300 ease-out group-hover:scale-y-50 group-data-[active=true]:scale-y-100" />
    <IconTile icon={icon} />
    <span className="min-w-0 flex-1">
      <span className="block text-sm font-medium text-zinc-100">{label}</span>
      <span className="block truncate text-xs text-zinc-500">{hint}</span>
    </span>
    <ChevronRight className="size-4 shrink-0 text-zinc-500 transition duration-300 ease-out group-hover:translate-x-0.5 group-hover:text-zinc-300 group-data-[active=true]:rotate-180 group-data-[active=true]:text-accent" />
  </button>
)

type LinkItem = {
  title: string
  description: string
  href: string
  iconSrc?: string
  icon?: ReactNode
}

const LinkRow = ({
  title,
  description,
  href,
  iconSrc,
  icon,
  compact
}: LinkItem & { compact?: boolean }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    className="group flex items-start gap-3 rounded-xl px-3 py-2.5 transition duration-200 ease-out hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
  >
    {!compact && <IconTile src={iconSrc} icon={icon} alt="" />}
    <span className="min-w-0 flex-1">
      <span className="flex items-center gap-1 text-sm font-medium text-zinc-100">
        {compact && icon && (
          <span className="text-zinc-500 group-hover:text-accent">{icon}</span>
        )}
        {title}
        <ArrowUpRight className="size-3.5 -translate-x-1 translate-y-0.5 text-zinc-500 opacity-0 transition duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-accent group-hover:opacity-100" />
      </span>
      <span className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-zinc-500 transition-colors group-hover:text-zinc-400">
        {description}
      </span>
    </span>
  </a>
)

const ProjectsData: LinkItem[] = [
  {
    title: 'Tendies Brawl',
    description:
      'A free multiplayer stock trading game in the browser: trade against friends and AI bots on a live order book and finish with the best P&L.',
    href: 'https://tendiesbrawl.com/',
    iconSrc: 'https://tendiesbrawl.com/favicon.png'
  },
  {
    title: 'BlameLoL',
    description:
      'Analyzes your recent League of Legends games and names the teammate to blame for your losses.',
    href: 'https://blamelol.com/',
    iconSrc: 'https://blamelol.com/favicon.svg'
  },
  {
    title: 'SkyBuds',
    description:
      'A personal project integrating Three.js, NFTs and serverless functions. It is the scene behind this page.',
    href: 'https://skybuds.benjylarcher.com',
    iconSrc: '/skybuds_ico.jpg'
  },
  {
    title: 'RendrGen',
    description:
      'An affordable service that offers renders of digital assets. Perfect for portfolios, listings and more.',
    href: 'https://rendrgen.com/',
    iconSrc: '/rendrgen_124.png'
  },
  {
    title: 'TPLDrifters',
    description:
      'End-to-end 3D avatar creator from NFTs with a Blender-powered backend.',
    href: 'https://tpldrifters.com/',
    iconSrc: 'https://tpldrifters.com/favicon.ico'
  },
  {
    title: 'Authi',
    description: 'Authentic Insights & Messaging.',
    href: 'https://authi.com/',
    iconSrc: 'https://authi.com/favicon.ico'
  },
  {
    title: 'Ask ChatGPT about me',
    description: "See what OpenAI's ChatGPT can find about me.",
    href: 'https://chatgpt.com/share/680056be-83e0-800f-a091-f04679a6759c',
    icon: <Sparkles className="size-[18px]" />
  }
]

const WhatImWorkingOnData: LinkItem[] = [
  {
    title: 'Authi',
    description: 'Authentic Insights & Messaging, my day job.',
    href: 'https://www.authi.com/',
    icon: <ArrowUpRight className="size-3.5" />
  },
  {
    title: 'SkyBuds',
    description:
      'A personal project integrating Three.js, NFTs and serverless functions.',
    href: 'https://github.com/Benjythebee/skybuds',
    icon: <Github className="size-3.5" />
  },
  {
    title: 'Character Studio',
    description:
      'An open-source project to make creating 3D characters more accessible.',
    href: 'https://github.com/M3-org/CharacterStudio',
    icon: <Github className="size-3.5" />
  },
  {
    title: 'RendrGen',
    description:
      'A service that offers renders of digital assets at an affordable price.',
    href: 'https://github.com/Benjythebee/rendrgen',
    icon: <Github className="size-3.5" />
  },
  {
    title: 'TongueUp',
    description:
      'A small mobile app that reminds you to keep your tongue on the roof of your mouth.',
    href: 'https://tongueup.benjylarcher.com/',
    icon: <ArrowUpRight className="size-3.5" />
  }
]
