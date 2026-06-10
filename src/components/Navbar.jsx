import { useState, useEffect } from 'react'

const links = [
  { label: 'Work', href: '#portfolio' },
  { label: 'Award', href: '#award' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [lastY, setLastY] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const curY = window.scrollY
      if (curY > lastY && curY > 80) setHidden(true)
      else setHidden(false)
      setLastY(curY)
      setScrolled(curY > 40)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [lastY])

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 px-6 md:px-10 py-4 flex items-center justify-between
        transition-all duration-500 ease-in-out
        ${hidden ? '-translate-y-full' : 'translate-y-0'}
        ${scrolled ? 'bg-surface-950/85 backdrop-blur-lg border-b border-surface-800' : 'bg-transparent border-b border-transparent'}`}
    >
      <a
        href="#"
        className="text-surface-100 font-display text-2xl tracking-tight hover:text-accent transition-colors"
        style={{ fontVariationSettings: "'wght' 300" }}
      >
        Doverr
      </a>

      <div className="flex items-center gap-8">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="text-surface-400 text-xs uppercase tracking-[0.15em] hover:text-accent-light transition-colors hidden sm:inline"
          >
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  )
}