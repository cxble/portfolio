import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')

  const send = (e) => {
    e.preventDefault()
    setStatus('sending')
    setTimeout(() => {
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    }, 1000)
  }

  return (
    <footer id="contact" className="py-24 md:py-32 px-4 md:px-10 bg-surface-950 border-t border-surface-800">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-16 md:gap-20">
          {/* Left: Info */}
          <div className="md:w-1/2 max-w-md">
            <p className="section-label">&mdash; Contact</p>
            <h2
              className="font-display text-4xl md:text-6xl lg:text-7xl text-surface-50 leading-[0.92] mb-8"
              style={{ fontVariationSettings: "'wght' 300" }}
            >
              Get In<br />Touch
            </h2>
            <p className="text-surface-400 text-sm leading-relaxed mb-10 max-w-[35ch]">
              Have a project in mind? Let&rsquo;s work together. Reach out and I&rsquo;ll get
              back to you.
            </p>

            <div className="space-y-4">
              {[
                { label: 'Email', value: 'hello@doverr.com' },
                { label: 'Location', value: 'Indonesia' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <span className="text-surface-500 text-xs uppercase tracking-[0.15em] w-20 shrink-0">
                    {item.label}
                  </span>
                  <span className="text-surface-200 text-sm">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: FORN-style minimal form */}
          <form onSubmit={send} className="md:w-1/2 max-w-md space-y-8">
            {['name', 'email', 'message'].map((field) => {
              const label = field === 'name' ? 'Name' : field === 'email' ? 'Email' : 'Message'
              const placeholder = field === 'name' ? 'Your name' : field === 'email' ? 'your@email.com' : 'Tell me about your project...'
              const isTextarea = field === 'message'

              return (
                <div key={field}>
                  <label htmlFor={field} className="block text-surface-500 text-xs uppercase tracking-[0.15em] mb-2">
                    {label}
                  </label>
                  {isTextarea ? (
                    <textarea
                      id={field}
                      rows={4}
                      required
                      value={form[field]}
                      onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                      className="w-full py-2 bg-transparent border-b border-surface-600 text-surface-100 placeholder-surface-600 focus:outline-none focus:border-accent transition-colors text-base resize-none"
                      placeholder={placeholder}
                    />
                  ) : (
                    <input
                      id={field}
                      type={field === 'email' ? 'email' : 'text'}
                      required
                      value={form[field]}
                      onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                      className="w-full py-2 bg-transparent border-b border-surface-600 text-surface-100 placeholder-surface-600 focus:outline-none focus:border-accent transition-colors text-base"
                      placeholder={placeholder}
                    />
                  )}
                </div>
              )
            })}

            <button
              type="submit"
              disabled={status === 'sending' || status === 'sent'}
              className={`w-full py-3 rounded-lg font-medium text-sm uppercase tracking-[0.15em] transition-all cursor-pointer ${
                status === 'sent'
                  ? 'bg-audio text-white'
                  : 'bg-accent hover:bg-accent-light text-white'
              } disabled:opacity-60 disabled:cursor-not-allowed`}
            >
              {status === 'sending' ? 'Sending…' : status === 'sent' ? 'Sent ✓' : 'Send Message'}
            </button>
          </form>
        </div>

        {/* Footer bar */}
        <div className="mt-24 pt-8 border-t border-surface-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-surface-500 text-xs">
          <p>© {new Date().getFullYear()} Doverr. All rights reserved.</p>
          <div className="flex gap-6">
            {['GitHub', 'YouTube', 'Instagram'].map((s) => (
              <a key={s} href="#" className="hover:text-accent-light transition-colors uppercase tracking-[0.1em]">
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}