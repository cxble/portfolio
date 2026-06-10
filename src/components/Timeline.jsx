const events = [
  {
    period: '2023 — Present',
    title: 'Equator College',
    subtitle: "Bachelor's Degree in Computer Science",
    desc: 'Focused on software engineering, digital media, and creative technology. Active in multimedia production and startup incubation programs.',
    tags: ['IPK: 3.50+', 'Multimedia Specialization', 'Startup Incubation'],
  },
]

export default function Timeline() {
  return (
    <section id="timeline" className="py-24 md:py-32 px-4 md:px-10 bg-surface-900">
      <div className="max-w-7xl mx-auto">
        <p className="section-label">&mdash; Background</p>

        <div className="flex flex-col md:flex-row justify-between items-start gap-12 md:gap-20 mb-16">
          <div className="md:w-1/2 md:sticky md:top-32">
            <h2
              className="font-display text-4xl md:text-6xl lg:text-7xl text-surface-50 leading-[0.92]"
              style={{ fontVariationSettings: "'wght' 300" }}
            >
              Education<br />&amp; Experience
            </h2>
          </div>
          <p className="md:w-1/2 text-surface-400 text-sm md:text-base leading-relaxed md:pt-8 max-w-[38ch]">
            My academic journey and professional experience in multimedia production
            and software engineering.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-surface-700" />

          {events.map((e, i) => (
            <div key={i} className="relative pl-10 pb-16 last:pb-0">
              <div className="absolute left-0 top-0 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-accent border-2 border-surface-900" />

              <span className="text-accent text-xs uppercase tracking-[0.15em] font-medium">{e.period}</span>
              <h3 className="text-xl font-display text-surface-100 mt-2 mb-1" style={{ fontVariationSettings: "'wght' 500" }}>{e.title}</h3>
              <p className="text-surface-500 text-sm">{e.subtitle}</p>
              <p className="text-surface-400 text-sm leading-relaxed mt-4 max-w-[45ch]">{e.desc}</p>

              <div className="flex flex-wrap gap-2 mt-5">
                {e.tags.map((t, j) => (
                  <span key={j} className="px-3 py-1 bg-accent/10 text-accent-light text-xs rounded-full border border-accent/20">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}