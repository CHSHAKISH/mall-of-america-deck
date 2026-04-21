import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Drawer.css'

/**
 * Full-screen slide-up drawer that hosts sub-modules.
 * Locks body scroll when open.
 */
export default function Drawer({ isOpen, onClose, title, children }) {
  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="drawer__backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Drawer panel */}
          <motion.div
            className="drawer__panel"
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
          >
            {/* Drag handle */}
            <div className="drawer__handle" />

            {/* Header */}
            <div className="drawer__header">
              <div className="drawer__header-left">
                <span className="drawer__header-logo">MOA</span>
                <span className="drawer__header-title">{title}</span>
              </div>
              <button
                className="drawer__close"
                onClick={onClose}
                aria-label="Close"
                id="drawer-close-btn"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>
            </div>

            {/* Scrollable content */}
            <div className="drawer__body">
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
