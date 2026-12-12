import { useState } from 'react'

export const BackgroundSkybuds = () => {
  const [loaded, setLoaded] = useState(false)

  return (
    <div className="absolute inset-0 overflow-hidden bg-[radial-gradient(ellipse_at_30%_20%,#2a2350_0%,#0b0b12_60%)]">
      <iframe
        title="SkyBuds, an interactive 3D scene"
        src="https://skybuds.benjylarcher.com/?view=true"
        onLoad={() => setLoaded(true)}
        data-loaded={loaded}
        className="size-full scale-[1.03] border-0 opacity-0 transition duration-1000 ease-out data-[loaded=true]:scale-100 data-[loaded=true]:opacity-100"
      />
      {/* Soft shade on the right so the sidebar always reads well. */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[40rem] bg-gradient-to-l from-black/40 to-transparent md:block" />
    </div>
  )
}
