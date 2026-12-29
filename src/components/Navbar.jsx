import { useState, useEffect } from 'react'

import Logo from './Logo'

const NAV_LINKS = [
  { href: '#features',     label: 'Features' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#for-brokers',  label: 'For Brokers' },
  { href: '#faq',          label: 'FAQ' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const onOutside = (e) => {
      const nav = document.getElementById('navbar')
      if (nav && !nav.contains(e.target)) setMenuOpen(false)
    }
    document.addEventListener('click', onOutside)
    return () => {
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('click', onOutside)
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
      <div className="container navbar-inner">
        <a href="#hero" className="legal-logo-link" onClick={closeMenu}>
          <Logo />
        </a>

        <ul className={`nav-links${menuOpen ? ' open' : ''}`} id="navLinks">
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href} className="nav-link" onClick={closeMenu}>
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar-actions">
          <a href="#download" className="btn btn-primary nav-cta" onClick={closeMenu}>
            Get the App
          </a>
          <button
            className={`hamburger${menuOpen ? ' open' : ''}`}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            aria-controls="navLinks"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </nav>
  )
}
