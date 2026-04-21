import { useState, useEffect, useRef, useCallback } from 'react'
import Nav from './components/Nav'
import Drawer from './components/Drawer'
import Slide1 from './slides/Slide1'
import Slide2 from './slides/Slide2'
import Slide3 from './slides/Slide3'
import Slide4 from './slides/Slide4'
import Slide5 from './slides/Slide5'
import Slide6 from './slides/Slide6'
import EventsModule from './modules/EventsModule'
import SponsorshipModule from './modules/SponsorshipModule'
import LeasingModule from './modules/LeasingModule'
import './App.css'

const SLIDE_IDS = ['slide-1', 'slide-2', 'slide-3', 'slide-4', 'slide-5', 'slide-6']

export default function App() {
  const [activeSlide, setActiveSlide] = useState(1)
  const [activeDrawer, setActiveDrawer] = useState(null) // 'events' | 'sponsorship' | 'leasing' | null
  const observerRef = useRef(null)

  // Keep track of active slide based on scroll position
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.3) {
            const id = entry.target.id
            const idx = SLIDE_IDS.indexOf(id) + 1
            if (idx > 0) setActiveSlide(idx)
          }
        })
      },
      { threshold: 0.3 }
    )

    SLIDE_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observerRef.current.observe(el)
    })

    return () => observerRef.current?.disconnect()
  }, [])

  const navigateTo = useCallback((slideNum) => {
    const el = document.getElementById(SLIDE_IDS[slideNum - 1])
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
      setActiveSlide(slideNum)
    }
  }, [])

  const openDrawer = useCallback((name) => setActiveDrawer(name), [])
  const closeDrawer = useCallback(() => setActiveDrawer(null), [])

  return (
    <div className="app">
      <Nav activeSlide={activeSlide} onNavigate={navigateTo} />

      <main id="main-content">
        <Slide1 onNavigate={navigateTo} />
        <Slide2 />
        <Slide3 onNavigate={navigateTo} openLeasing={() => openDrawer('leasing')} />
        <Slide4 onNavigate={navigateTo} />
        <Slide5 />
        <Slide6 onNavigate={navigateTo} openDrawer={openDrawer} />
      </main>

      {/* Sub-module drawers */}
      <Drawer
        isOpen={activeDrawer === 'events'}
        onClose={closeDrawer}
        title="Events & Venue Booking"
      >
        <EventsModule />
      </Drawer>

      <Drawer
        isOpen={activeDrawer === 'sponsorship'}
        onClose={closeDrawer}
        title="Sponsorship & Brand Partnerships"
      >
        <SponsorshipModule />
      </Drawer>

      <Drawer
        isOpen={activeDrawer === 'leasing'}
        onClose={closeDrawer}
        title="Retail Leasing"
      >
        <LeasingModule />
      </Drawer>
    </div>
  )
}
