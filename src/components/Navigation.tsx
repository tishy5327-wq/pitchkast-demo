import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface NavigationProps {
  onOpenInquiry: () => void
}

const navItems = [
  { href: '#opportunity', label: 'The Opportunity' },
  { href: '#narrative', label: 'Narrative' },
  { href: '#positioning', label: 'Services' },
  { href: '#proof', label: 'Track Record' },
  { href: '#formats', label: 'Formats' },
]

export default function Navigation({ onOpenInquiry }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`} role="banner">
      <div className="nav__container container flex flex--between">
        <a href="#showcase" className="nav__logo" aria-label="PitchKast - Home">
          <span className="nav__logo-mark">PK</span>
          <span className="nav__logo-text">PitchKast</span>
        </a>

        <nav className={`nav__menu ${mobileOpen ? 'nav__menu--open' : ''}`} role="navigation" aria-label="Main navigation">
          <ul className="nav__list flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="nav__link"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="nav__mobile-cta">
              <button
                type="button"
                className="btn btn--primary nav__cta"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenInquiry()
                }}
              >
                Start Your Build
              </button>
            </li>
          </ul>
        </nav>

        <div className="nav__actions flex flex--center">
          <button
            type="button"
            onClick={onOpenInquiry}
            className="btn btn--primary nav__cta-desktop"
          >
            Start Your Build <span aria-hidden="true">→</span>
          </button>
          <button
            className="nav__toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="nav-menu"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            <span className="nav__toggle-bar" aria-hidden="true" />
            <span className="nav__toggle-bar" aria-hidden="true" />
            <span className="nav__toggle-bar" aria-hidden="true" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="nav__backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>
    </header>
  )
}
