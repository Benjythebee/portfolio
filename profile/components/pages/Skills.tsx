import { useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import { stagger } from '../ui'

export const Skills = () => {
  const [search, setSearch] = useState('')
  const query = search.trim().toLowerCase()

  const groups = useMemo(() => {
    const matches = skills.filter(
      (s) =>
        !query ||
        s.title.toLowerCase().includes(query) ||
        s.category.toLowerCase().includes(query) ||
        String(s.competencyRating) === query
    )
    const byCategory = new Map<string, Skill[]>()
    for (const skill of matches) {
      const list = byCategory.get(skill.category) ?? []
      list.push(skill)
      byCategory.set(skill.category, list)
    }
    for (const list of byCategory.values()) {
      list.sort((a, b) => b.competencyRating - a.competencyRating)
    }
    return [...byCategory.entries()]
  }, [query])

  return (
    <div className="pb-6">
      <div className="sticky top-0 z-10 bg-zinc-950/80 px-5 py-3 backdrop-blur-xl">
        <label className="group relative block">
          <span className="sr-only">Search skills</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-500 transition-colors group-focus-within:text-accent" />
          <input
            type="search"
            placeholder="Search a skill, category or rating"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl bg-white/[0.06] py-2.5 pl-9 pr-9 text-sm text-zinc-100 ring-1 ring-inset ring-white/10 transition duration-200 ease-out placeholder:text-zinc-500 hover:ring-white/20 focus:bg-white/[0.08] focus:outline-none focus:ring-2 focus:ring-accent [&::-webkit-search-cancel-button]:hidden"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 grid size-6 -translate-y-1/2 animate-fade-in place-items-center rounded-full text-zinc-400 hover:bg-white/10 hover:text-white"
            >
              <X className="size-3.5" />
            </button>
          )}
        </label>
      </div>

      {groups.map(([category, list], gi) => (
        <section
          key={category}
          className="animate-fade-up px-5 pt-4"
          style={stagger(gi, 50, 120)}
        >
          <h3 className="flex items-baseline justify-between px-1 pb-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
            {category}
            <span className="tabular-nums text-zinc-600">{list.length}</span>
          </h3>
          <ul className="overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.03]">
            {list.map((skill, si) => (
              <li
                key={skill.title}
                className="flex items-center justify-between gap-4 border-b border-white/[0.04] px-3 py-2 text-sm transition-colors duration-200 last:border-b-0 hover:bg-white/[0.04]"
              >
                <span className="truncate text-zinc-200">
                  <Highlight text={skill.title} query={query} />
                </span>
                <Meter
                  value={skill.competencyRating}
                  delay={gi * 50 + si * 30 + 250}
                />
              </li>
            ))}
          </ul>
        </section>
      ))}

      {groups.length === 0 && (
        <div className="animate-fade-up px-5 pt-10 text-center">
          <img
            src="/ascii.png"
            alt=""
            className="mx-auto max-w-[220px] opacity-80"
          />
          <p className="mt-4 font-mono text-sm text-zinc-300">
            Can you teach it to me?
          </p>
        </div>
      )}
    </div>
  )
}

/** Five segments that fill left to right, staggered with the list. */
const Meter = ({ value, delay }: { value: number; delay: number }) => (
  <span
    role="img"
    aria-label={`${value} out of 5`}
    title={`${value} / 5`}
    className="flex shrink-0 gap-1"
  >
    {Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        className="h-1.5 w-4 overflow-hidden rounded-full bg-white/10"
      >
        {i < value && (
          <span
            className="block size-full origin-left animate-fill-x rounded-full bg-gradient-to-r from-amber-300 to-amber-400"
            style={{ animationDelay: `${delay + i * 40}ms` }}
          />
        )}
      </span>
    ))}
  </span>
)

const Highlight = ({ text, query }: { text: string; query: string }) => {
  const at = query ? text.toLowerCase().indexOf(query) : -1
  if (at < 0) return <>{text}</>
  return (
    <>
      {text.slice(0, at)}
      <mark className="rounded-sm bg-accent/25 text-white">
        {text.slice(at, at + query.length)}
      </mark>
      {text.slice(at + query.length)}
    </>
  )
}

type Skill = {
  category: string
  title: string
  likeRating?: number
  competencyRating: number
}

const skills: Skill[] = [
  {
    category: 'Programming Languages',
    title: 'JavaScript/Typescript',
    likeRating: 3,
    competencyRating: 5
  },
  {
    category: 'Frameworks',
    title: 'React - Next.JS',
    likeRating: 3,
    competencyRating: 5
  },
  {
    category: 'Frameworks',
    title: 'Vue.js',
    likeRating: 3,
    competencyRating: 4
  },
  {
    category: 'Frameworks',
    title: 'Svelte - SvelteKit',
    likeRating: 3,
    competencyRating: 1
  },
  {
    category: 'Programming Languages',
    title: 'CSS / Tailwind CSS',
    likeRating: 3,
    competencyRating: 5
  },
  {
    category: 'Frameworks',
    title: 'Node.js',
    likeRating: 3,
    competencyRating: 5
  },
  {
    category: 'Programming Languages',
    title: 'Python',
    likeRating: 3,
    competencyRating: 5
  },
  { category: 'Programming Languages', title: 'Rust', competencyRating: 2 },
  {
    category: 'Programming Languages',
    title: 'PHP',
    likeRating: 1,
    competencyRating: 3
  },
  { category: 'Programming Languages', title: 'Golang', competencyRating: 2 },
  { category: 'Programming Languages', title: 'C#', competencyRating: 2 },
  { category: 'Programming Languages', title: 'Java', competencyRating: 3 },
  {
    category: 'Programming Languages',
    title: 'Kotlin',
    likeRating: 4,
    competencyRating: 4
  },
  {
    category: 'Frameworks',
    title: 'Bun.JS',
    competencyRating: 5,
    likeRating: 3
  },
  {
    category: 'Bundler & Tools',
    title: 'Vite',
    competencyRating: 5,
    likeRating: 3
  },
  {
    category: 'Bundler & Tools',
    title: 'Webpack',
    competencyRating: 4,
    likeRating: 1
  },
  {
    category: 'Bundler & Tools',
    title: 'Parcel',
    competencyRating: 4,
    likeRating: 2
  },
  {
    category: '3D Graphics',
    title: 'Three.js',
    competencyRating: 5,
    likeRating: 3
  },
  {
    category: '3D Graphics',
    title: 'Babylon.js',
    competencyRating: 5,
    likeRating: 3
  },
  {
    category: 'AI',
    title: 'AI Prompting',
    competencyRating: 5
  },
  {
    category: 'AI',
    title: 'Self-Hosted Ollama',
    competencyRating: 5
  },
  {
    category: 'Version Control',
    title: 'Git',
    competencyRating: 5,
    likeRating: 3
  },
  {
    category: 'Databases',
    title: 'PostgreSQL',
    competencyRating: 5,
    likeRating: 3
  },
  {
    category: 'Databases',
    title: 'MongoDB',
    competencyRating: 5,
    likeRating: 2
  },
  {
    category: 'Databases',
    title: 'GraphQL',
    competencyRating: 4
  },
  { category: 'Databases', title: 'Redis', competencyRating: 5, likeRating: 5 },
  {
    category: 'Databases',
    title: 'SQLite',
    competencyRating: 5,
    likeRating: 2
  },
  { category: 'Databases', title: 'MySQL', competencyRating: 5, likeRating: 2 },
  {
    category: 'Monitoring',
    title: 'Prometheus',
    competencyRating: 4
  },
  {
    category: 'Monitoring',
    title: 'AWS Cloudwatch',
    competencyRating: 5
  },
  {
    category: 'Monitoring',
    title: 'Clarity',
    competencyRating: 5
  },
  {
    category: 'Cloud & Hosting',
    title: 'AWS',
    competencyRating: 5,
    likeRating: 1
  },
  {
    category: 'Cloud & Hosting',
    title: 'Vercel',
    competencyRating: 5,
    likeRating: 2
  },
  {
    category: 'Cloud & Hosting',
    title: 'Digital Ocean',
    competencyRating: 5,
    likeRating: 3
  },
  {
    category: 'Cloud & Hosting',
    title: 'Heroku',
    competencyRating: 5,
    likeRating: 3
  },
  {
    category: 'CI/CD',
    title: 'circleci',
    competencyRating: 5,
    likeRating: 3
  },
  {
    category: 'CI/CD',
    title: 'Github Actions',
    competencyRating: 5,
    likeRating: 3
  },
  {
    category: 'Monitoring',
    title: 'Sentry',
    competencyRating: 5,
    likeRating: 1
  },
  {
    category: 'Monitoring',
    title: 'Grafana',
    competencyRating: 4,
    likeRating: 2
  },
  {
    category: 'Blockchain',
    title: 'Solidity',
    competencyRating: 5,
    likeRating: 3
  },
  {
    category: 'Blockchain',
    title: 'hardhat',
    competencyRating: 5,
    likeRating: 3
  },
  {
    category: 'Blockchain',
    title: 'ethers.js',
    competencyRating: 5,
    likeRating: 2
  },
  {
    category: 'Blockchain',
    title: 'web3.js',
    competencyRating: 5,
    likeRating: 1
  },
  {
    category: 'Statistics',
    title: 'R',
    competencyRating: 4,
    likeRating: 3
  },
  {
    category: 'Work Management',
    title: 'Asana',
    competencyRating: 5
  },
  {
    category: 'Platform',
    title: 'Shopify',
    competencyRating: 5
  },
  {
    category: 'Platform',
    title: 'Storyblok',
    competencyRating: 4
  },
  {
    category: 'Platform',
    title: 'Squarespace',
    competencyRating: 5
  },
  {
    category: 'Platform',
    title: 'Wordpress',
    competencyRating: 5
  },
  {
    category: 'Payment Processing',
    title: 'Stripe',
    competencyRating: 5
  },
  {
    category: 'Payment Processing',
    title: 'Paypal',
    competencyRating: 5
  },
  {
    category: 'Payment Processing',
    title: 'Coinbase Commerce',
    competencyRating: 5
  },
  {
    category: 'Work Management',
    title: 'Jira',
    competencyRating: 5
  },
  {
    category: 'Design',
    title: 'Figma',
    competencyRating: 3
  },
  {
    category: 'Frameworks',
    title: 'React Native',
    competencyRating: 4
  },
  {
    category: 'Frameworks',
    title: 'Expo',
    competencyRating: 3
  },
  {
    category: 'Frameworks',
    title: 'Atlassian forge',
    competencyRating: 4
  }
]
