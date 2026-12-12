import { useCallback, useEffect, useState } from 'react'
import { Menu } from 'lucide-react'
import { BackgroundSkybuds } from './components/background'
import Sidebar from './components/menu'
import { DetailPanel } from './components/DetailPanel'
import { Timeline } from './components/pages/Timeline'
import { Skills } from './components/pages/Skills'
import { IconButton, glass } from './components/ui'
import { classNames } from './utils'

export type Tab = 'timeline' | 'skills'

const panels: Record<Tab, { title: string; subtitle: string }> = {
  timeline: { title: 'Timeline', subtitle: 'Work, study and milestones' },
  skills: { title: 'Skills', subtitle: 'Self-rated from 1 to 5' }
}

const isTab = (value: unknown): value is Tab =>
  value === 'timeline' || value === 'skills'

/** Supports both ?t=skills and ?tab=skills, as before. */
const readTabFromUrl = (): Tab | null => {
  const params = new URLSearchParams(window.location.search)
  const value = params.get('t') ?? params.get('tab')
  return isTab(value) ? value : null
}

const writeTabToUrl = (tab: Tab | null) => {
  const url = new URL(window.location.href)
  url.searchParams.delete('tab')
  if (tab) url.searchParams.set('t', tab)
  else url.searchParams.delete('t')
  window.history.replaceState(null, '', url)
}

function App() {
  const [tab, setTab] = useState<Tab | null>(readTabFromUrl)
  // The last opened tab stays rendered while the panel animates closed.
  const [shownTab, setShownTab] = useState<Tab>(tab ?? 'timeline')
  // Bumped on every open so the content remounts and its entrance replays.
  const [openCount, setOpenCount] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)

  const selectTab = useCallback((next: Tab | null) => {
    setTab(next)
    writeTabToUrl(next)
    if (next) {
      setShownTab(next)
      setOpenCount((n) => n + 1)
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (tab) selectTab(null)
      else setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [tab, selectTab])

  const panel = panels[shownTab]

  return (
    <div className="relative size-full font-sans text-zinc-100">
      <BackgroundSkybuds />

      <IconButton
        onClick={() => setMenuOpen(true)}
        aria-label="Open menu"
        aria-expanded={menuOpen}
        className={classNames(
          glass,
          'fixed right-4 top-4 z-10 size-11 animate-fade-in md:hidden'
        )}
      >
        <Menu className="size-5" />
      </IconButton>

      <Sidebar
        tab={tab}
        onSelectTab={selectTab}
        mobileOpen={menuOpen}
        onMobileOpenChange={setMenuOpen}
      />

      <DetailPanel
        open={tab !== null}
        title={panel.title}
        subtitle={panel.subtitle}
        onClose={() => selectTab(null)}
      >
        {shownTab === 'timeline' ? (
          <Timeline key={openCount} />
        ) : (
          <Skills key={openCount} />
        )}
      </DetailPanel>
    </div>
  )
}

export default App
