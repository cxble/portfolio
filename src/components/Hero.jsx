export default function Hero() {
  return (
    <section className="splash noise" style={{ position: 'relative' }}>
      <div className="inner">
        {/* Left / Top: Decorative visual */}
        <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-accent/[0.07] via-surface-900 to-surface-950 rounded-2xl border border-surface-700 relative overflow-hidden">
          {/* Subtle grid */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                'linear-gradient(var(--color-surface-100) 1px, transparent 1px), linear-gradient(90deg, var(--color-surface-100) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />
          <div className="relative text-center p-8">
            <svg
              className="w-28 h-28 mx-auto text-accent/50 mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={1}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z"
              />
            </svg>
            <p className="text-surface-500 text-xs uppercase tracking-[0.15em]">
              Reel / Showreel
            </p>
          </div>
        </div>

        {/* Right / Bottom: Text + scroll arrow */}
        <div className="flex flex-col items-start justify-between h-full py-4 min-w-0">
          <div className="flex-1 flex flex-col justify-center">
            <p className="text-accent text-xs uppercase tracking-[0.2em] font-semibold mb-5">
              Multimedia Portfolio
            </p>
            <h1
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display text-surface-50 leading-[0.88] tracking-tight mb-4"
              style={{ fontVariationSettings: "'wght' 300, 'SOFT' 50" }}
            >
              Doverr
            </h1>
            <p className="text-surface-500 text-xs uppercase tracking-[0.15em] max-w-[24ch] leading-relaxed">
              Video Editing &middot; 3D Modeling &middot; Audio Production &middot; Graphic Design
            </p>
          </div>

          {/* FORN-style scroll arrow */}
          <div className="flex flex-col items-center gap-2">
            <div className="w-px h-16 bg-surface-600" />
            <svg
              className="w-4 h-4 text-surface-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}