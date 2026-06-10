import { useState } from 'react'

const categories = [
  { id: 'all', label: 'All' },
  { id: 'video', label: 'Video' },
  { id: 'modeling', label: '3D' },
  { id: 'audio', label: 'Audio' },
  { id: 'design', label: 'Design' },
]

const tabActive = {
  all: 'bg-accent text-white',
  video: 'bg-video text-white',
  modeling: 'bg-modeling text-white',
  audio: 'bg-audio text-white',
  design: 'bg-design text-white',
}

const tabInactive = 'bg-surface-800 text-surface-400 hover:text-surface-200 hover:bg-surface-700'

const projects = [
  { id: 1, title: 'Music Video', desc: 'Professional music video edit', cat: 'video' },
  { id: 2, title: 'Character Model', desc: '3D character & rigging', cat: 'modeling' },
  { id: 3, title: 'Beat Tape Vol.1', desc: 'FL Studio production showcase', cat: 'audio' },
  { id: 4, title: 'Brand Identity', desc: 'Logo & brand guidelines', cat: 'design' },
  { id: 5, title: 'Short Film', desc: 'Narrative short film edit', cat: 'video' },
  { id: 6, title: 'Environment', desc: '3D environment concept', cat: 'modeling' },
  { id: 7, title: 'Podcast Mix', desc: 'Audio mixing & mastering', cat: 'audio' },
  { id: 8, title: 'Poster Series', desc: 'Event poster collection', cat: 'design' },
]

const embedIcon = (cat) => {
  if (cat === 'video')
    return <svg className="w-8 h-8 text-video/60" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
  if (cat === 'modeling')
    return <svg className="w-8 h-8 text-modeling/60" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" /></svg>
  if (cat === 'audio')
    return <svg className="w-8 h-8 text-audio/60" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" /></svg>
  return <svg className="w-8 h-8 text-design/60" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
}

export default function PortfolioGrid() {
  const [tab, setTab] = useState('all')
  const visible = tab === 'all' ? projects : projects.filter((p) => p.cat === tab)

  return (
    <section id="portfolio" className="py-24 md:py-32 px-4 md:px-10 bg-surface-950">
      <div className="max-w-7xl mx-auto">
        <p className="section-label">&mdash; Portfolio</p>
        <h2
          className="font-display text-4xl md:text-6xl lg:text-7xl text-surface-50 leading-[0.92] mb-4"
          style={{ fontVariationSettings: "'wght' 300" }}
        >
          My Work
        </h2>
        <p className="text-surface-500 text-sm max-w-[40ch] mb-12">
          A curated selection of projects across video, 3D, audio, and design.
        </p>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setTab(c.id)}
              className={`px-4 py-1.5 rounded-full text-xs uppercase tracking-[0.1em] font-medium transition-all cursor-pointer ${
                tab === c.id ? tabActive[c.id] : tabInactive
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Bento grid */}
        {visible.length > 0 ? (
          <div className="bento-grid">
            {visible.map((p) => (
              <div key={p.id} className="item group">
                <div className="h-44 flex items-center justify-center bg-surface-900 transition-colors group-hover:bg-surface-850">
                  {embedIcon(p.cat)}
                </div>
                <div className="p-5">
                  <span className="block text-xs uppercase tracking-[0.1em] font-medium mb-1"
                    style={{
                      color:
                        p.cat === 'video' ? 'var(--color-video)' :
                        p.cat === 'modeling' ? 'var(--color-modeling)' :
                        p.cat === 'audio' ? 'var(--color-audio)' :
                        'var(--color-design)',
                    }}>
                    {p.cat}
                  </span>
                  <h3 className="text-surface-100 font-medium text-sm">{p.title}</h3>
                  <p className="text-surface-500 text-xs mt-1">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-24 text-center">
            <p className="text-surface-500 text-sm">No projects in this category yet.</p>
          </div>
        )}
      </div>
    </section>
  )
}