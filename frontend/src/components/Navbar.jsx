import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/skills', label: 'Skills' },
  { to: '/certifications', label: 'Certifications' },
  { to: '/recommendation', label: 'Recommendations' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const nav = document.querySelector('.nav')
    const hero = document.querySelector('.hero')
    if (!nav || !hero) return

    let lastY = window.scrollY
    let ticking = false

    const update = () => {
      ticking = false
      const y = window.scrollY
      if (Math.abs(y - lastY) >= 8) {
        if (y > lastY && y > 120) nav.classList.add('is-hidden')
        else nav.classList.remove('is-hidden')
        lastY = y
      }
      const heroRect = hero.getBoundingClientRect()
      const navHeight = nav.getBoundingClientRect().height || 72
      nav.classList.toggle('nav--solid', heroRect.bottom <= navHeight + 8)
    }

    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  return (
    <header className={`nav${isOpen ? ' is-open' : ''}`} id="top">
      <div className="brand">
        <span className="brand-dot" aria-hidden="true" />
        <span className="brand-glow">MY PORTFOLIO &raquo;</span>
      </div>

      <nav className="nav-links" aria-label="Primary">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            onClick={() => setIsOpen(false)}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <button
        className={`nav-toggle${isOpen ? ' is-open' : ''}`}
        type="button"
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isOpen}
        data-nav-toggle
        onClick={() => setIsOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>
    </header>
  )
}