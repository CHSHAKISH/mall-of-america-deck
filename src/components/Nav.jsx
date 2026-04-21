import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Nav.css'

const navItems = [
  { id: 1, label: 'Home', icon: '◆' },
  { id: 2, label: 'Why MOA', icon: '◉' },
  { id: 3, label: 'Retail', icon: '▪' },
  { id: 4, label: 'Dining', icon: '⬡' },
  { id: 5, label: 'Attractions', icon: '★' },
  { id: 6, label: 'Events', icon: '◈' },
]

export default function Nav({ activeSlide, onNavigate }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <>
      <motion.nav
        className={`nav ${scrolled ? 'nav--scrolled' : ''}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
      >
        <div className="nav__inner">
          {/* Logo */}
          <div className="nav__logo">
            <span className="nav__logo-mark">MOA</span>
            <span className="nav__logo-divider" />
            <span className="nav__logo-sub">Mall of America</span>
          </div>

          {/* Desktop nav */}
          <ul className="nav__links" role="navigation" aria-label="Main navigation">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  className={`nav__link ${activeSlide === item.id ? 'nav__link--active' : ''}`}
                  onClick={() => onNavigate(item.id)}
                  aria-current={activeSlide === item.id ? 'page' : undefined}
                  id={`nav-link-${item.id}`}
                >
                  {item.label}
                  {activeSlide === item.id && (
                    <motion.span
                      className="nav__link-indicator"
                      layoutId="nav-indicator"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="nav__cta">
            <button
              className="btn-primary nav__cta-btn"
              onClick={() => onNavigate(6)}
              id="nav-cta-btn"
            >
              Get in Touch
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="nav__hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            id="nav-hamburger"
          >
            <span className={`nav__hamburger-line ${menuOpen ? 'open' : ''}`} />
            <span className={`nav__hamburger-line ${menuOpen ? 'open' : ''}`} />
            <span className={`nav__hamburger-line ${menuOpen ? 'open' : ''}`} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="nav__mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
          >
            {navItems.map((item, i) => (
              <motion.button
                key={item.id}
                className={`nav__mobile-link ${activeSlide === item.id ? 'active' : ''}`}
                onClick={() => { onNavigate(item.id); setMenuOpen(false) }}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                id={`mobile-nav-link-${item.id}`}
              >
                <span className="nav__mobile-icon">{item.icon}</span>
                {item.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Side progress dots */}
      <div className="nav__progress" role="navigation" aria-label="Slide progress">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`nav__dot ${activeSlide === item.id ? 'nav__dot--active' : ''}`}
            onClick={() => onNavigate(item.id)}
            title={item.label}
            aria-label={`Go to ${item.label}`}
            id={`progress-dot-${item.id}`}
          />
        ))}
      </div>
    </>
  )
}
