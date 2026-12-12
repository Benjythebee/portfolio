import { ReactNode } from 'react'
import {
  ArrowUpRight,
  BriefcaseBusiness,
  GraduationCap,
  Smartphone,
  Star
} from 'lucide-react'
import { stagger } from '../ui'

type Kind = 'work' | 'education' | 'milestone' | 'project'

const kinds: Record<
  Kind,
  { label: string; dot: string; text: string; icon: ReactNode }
> = {
  work: {
    label: 'Work',
    dot: 'bg-pink-200 text-pink-950',
    text: 'text-pink-200',
    icon: <BriefcaseBusiness className="size-3.5" />
  },
  education: {
    label: 'Education',
    dot: 'bg-fuchsia-300 text-fuchsia-950',
    text: 'text-fuchsia-300',
    icon: <GraduationCap className="size-3.5" />
  },
  milestone: {
    label: 'Milestone',
    dot: 'bg-indigo-300 text-indigo-950',
    text: 'text-indigo-300',
    icon: <Star className="size-3.5" />
  },
  project: {
    label: 'Project',
    dot: 'bg-sky-300 text-sky-950',
    text: 'text-sky-300',
    icon: <Smartphone className="size-3.5" />
  }
}

export const Timeline = () => (
  <ol className="relative px-5 py-6">
    {/* The rail draws itself downward when the panel opens. */}
    <span
      aria-hidden
      className="absolute bottom-10 left-[31px] top-9 w-px origin-top animate-grow-y bg-gradient-to-b from-white/25 via-white/10 to-transparent"
    />
    {elements.map((element, i) => {
      const kind = kinds[element.kind]
      const current = element.date.includes('Present')
      return (
        <li
          key={`${element.title}-${element.date}`}
          className="relative animate-fade-up pb-5 pl-10 last:pb-0"
          style={stagger(i, 70, 150)}
        >
          <span
            className={`absolute left-0 top-3 grid size-6 place-items-center rounded-full ring-4 ring-zinc-950 ${kind.dot}`}
          >
            {kind.icon}
            {current && (
              <span className="absolute inset-0 animate-ping rounded-full bg-pink-200/40" />
            )}
          </span>

          <article className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-4 transition duration-300 ease-out hover:border-white/[0.12] hover:bg-white/[0.05]">
            <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider">
              <span className={kind.text}>{kind.label}</span>
              <time className="text-zinc-500">{element.date}</time>
            </div>
            <h3 className="mt-2 text-[15px] font-semibold leading-snug text-zinc-100">
              {element.title}
            </h3>
            {element.subtitle && (
              <p className="text-sm text-zinc-400">{element.subtitle}</p>
            )}
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              {element.content}
            </p>
            {element.link && (
              <a
                href={element.link}
                target="_blank"
                rel="noreferrer"
                className="group mt-3 inline-flex items-center gap-1 rounded-full bg-white/[0.06] px-3 py-1 text-xs font-medium text-zinc-200 ring-1 ring-inset ring-white/10 transition duration-200 ease-out hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {element.buttonText || 'Visit'}
                <ArrowUpRight className="size-3.5 transition-transform duration-200 ease-out group-hover:-translate-y-px group-hover:translate-x-px" />
              </a>
            )}
          </article>
        </li>
      )
    })}
  </ol>
)

type Entry = {
  title: string
  subtitle?: string
  date: string
  content: string
  kind: Kind
  link?: string
  buttonText?: string
}

// Written oldest first, shown newest first.
const entries: Entry[] = [
  {
    title: 'Bachelor in Economics',
    subtitle: 'University of Otago',
    date: '2013 - 2016',
    content:
      'Bachelor of Economics with a focus on Economics, including Econometrics and Statistics.',
    kind: 'education'
  },
  {
    title: 'Deployed First Android App',
    date: '2016',
    content:
      'Deployed my first Android app: an app to transform your TV into a stroboscope.',
    kind: 'project'
  },
  {
    title: 'CFA level 1',
    date: '2017',
    content: 'Passed the Chartered Financial Analyst level 1.',
    kind: 'milestone'
  },
  {
    title: 'Master in Finance',
    subtitle: 'Massey University, Auckland',
    date: '2018 - 2020',
    content:
      'Master in Finance with Excellence. Thesis: Prospect theory and stock returns.',
    kind: 'education'
  },
  {
    title: 'Product Owner + F.S. Developer',
    subtitle: 'Voxels.com (Startup)',
    date: '2020 - 2022',
    content:
      'Preact, TypeScript, Solidity, Web3. Team management and project management.',
    kind: 'work'
  },
  {
    title: 'Senior Full Stack Developer',
    subtitle: 'Cyberbrokers.com',
    link: 'https://www.cyberbrokers.com/',
    buttonText: 'Visit Cyberbrokers',
    date: '2022 - 2025',
    content:
      'Next.js, React, Python, Node.js, leadership and ownership. Hand-built systems to create 3D assets in a production pipeline.',
    kind: 'work'
  },
  {
    title: 'Senior Full Stack Developer',
    subtitle: 'Authi.com',
    link: 'https://www.authi.com/',
    buttonText: 'Visit Authi',
    date: '2025 - Present',
    content:
      'Spring Boot, Kotlin, OpenAPI, Next.js, React. Building and maintaining a B2B SaaS product on top of Verifone Android devices.',
    kind: 'work'
  }
]

const elements = [...entries].reverse()
