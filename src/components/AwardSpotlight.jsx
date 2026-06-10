export default function AwardSpotlight() {
  return (
    <section
      id="award"
      className="text-section px-4 md:px-10 relative noise"
      style={{ position: 'relative' }}
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 md:gap-20">
          {/* Left: huge heading */}
          <div className="md:w-1/2 md:sticky md:top-32">
            <p className="section-label">&mdash; Featured Achievement</p>
            <h2>
              Grand<br />Diamond<br />Award
            </h2>
          </div>

          {/* Right: description */}
          <div className="md:w-1/2 md:pt-20">
            <p
              className="text-accent-light text-xl md:text-2xl font-display mb-6"
              style={{ fontVariationSettings: "'wght' 400" }}
            >
              RASA HALAL
            </p>
            <p className="text-surface-400 leading-relaxed mb-10 max-w-[38ch] text-sm md:text-base">
              Awarded the prestigious Grand Diamond Award at an international startup
              competition, recognizing innovation in the halal food technology space &mdash;
              blending cultural values with cutting-edge digital solutions.
            </p>

            <div className="space-y-5">
              {[
                { title: 'Grand Diamond Award', desc: 'Top honor at international startup competition' },
                { title: 'RASA HALAL', desc: 'Halal food technology platform' },
                { title: 'Global Impact', desc: 'Recognized for innovation and cultural relevance' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  <div>
                    <p className="text-surface-100 font-medium text-sm">{item.title}</p>
                    <p className="text-surface-500 text-xs mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}