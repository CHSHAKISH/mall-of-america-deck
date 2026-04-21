import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import AnimateIn from '../components/AnimateIn'
import nickImg from '../assets/moa_nickelodeon.webp'
import aquaImg from '../assets/moa_aquarium.webp'
import './Slide5.css'

const attractions = [
  {
    id: 'nickelodeon',
    name: 'Nickelodeon Universe',
    tagline: 'The Only Indoor Theme Park of Its Kind',
    description: 'A 7-acre indoor theme park featuring 27 rides and attractions, including America\'s only indoor log chute ride. Beloved Nickelodeon characters, a 7-story roller coaster, and immersive experiences make this the ultimate family destination — under one roof, year-round.',
    stats: [
      { val: '7', label: 'Acres' },
      { val: '27', label: 'Rides' },
      { val: '4M+', label: 'Annual Guests' },
    ],
    img: nickImg,
    color: '#FF6B00',
    icon: '🎢',
  },
  {
    id: 'sealife',
    name: 'SEA LIFE Minnesota',
    tagline: 'Underwater Wonder in the Heart of the Mall',
    description: 'One of the top aquariums in the Midwest, featuring 10,000+ sea creatures across multiple immersive zones, including a 360-degree ocean tunnel. Sharks, stingrays, jellyfish, and daily dive shows create an unforgettable experience for all ages.',
    stats: [
      { val: '10K+', label: 'Sea Creatures' },
      { val: '30+', label: 'Exhibits' },
      { val: '1M+', label: 'Annual Guests' },
    ],
    img: aquaImg,
    color: '#006EBB',
    icon: '🦈',
  },
  {
    id: 'more',
    name: 'More to Explore',
    tagline: 'Entertainment Without Limits',
    description: 'Beyond the headline attractions, MOA offers a 14-screen cinema complex, mini-golf courses, escape rooms, comedy clubs, bowling, climbing walls, and a packed calendar of live entertainment. There is always a reason to come back.',
    stats: [
      { val: '14', label: 'Cinema Screens' },
      { val: '12K+', label: 'Events/Year' },
      { val: '365', label: 'Days Open' },
    ],
    img: null,
    color: '#C9A84C',
    icon: '🎭',
  },
]

export default function Slide5() {
  const [active, setActive] = useState('nickelodeon')
  const current = attractions.find(a => a.id === active)

  return (
    <section id="slide-5" className="slide slide-5">
      <div className="container slide5__header-wrap">
        <AnimateIn>
          <div className="slide5__header">
            <span className="section-label">Attractions &amp; Entertainment</span>
            <h2>The Mega-<span className="gold-gradient-text">Differentiator</span></h2>
            <p className="slide5__intro">
              No other mall in America has this. A 7-acre indoor theme park, a world-class aquarium, 
              and a perpetual calendar of live entertainment — all under one roof.
            </p>
          </div>
        </AnimateIn>

        {/* Tab Switcher */}
        <div className="slide5__tabs" role="tablist" aria-label="Attractions">
          {attractions.map((attr) => (
            <button
              key={attr.id}
              className={`slide5__tab ${active === attr.id ? 'slide5__tab--active' : ''}`}
              onClick={() => setActive(attr.id)}
              role="tab"
              aria-selected={active === attr.id}
              id={`attraction-tab-${attr.id}`}
            >
              <span className="slide5__tab-icon">{attr.icon}</span>
              {attr.name}
            </button>
          ))}
        </div>
      </div>

      {/* Content panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          className="slide5__panel"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, ease: [0.16,1,0.3,1] }}
        >
          <div className="container slide5__panel-inner">
            {/* Left text */}
            <div className="slide5__panel-text">
              <div
                className="slide5__panel-badge"
                style={{ '--attr-color': current.color }}
              >
                {current.icon} {current.tagline}
              </div>
              <h3 className="slide5__panel-name">{current.name}</h3>
              <p className="slide5__panel-desc">{current.description}</p>

              <div className="slide5__panel-stats">
                {current.stats.map((s) => (
                  <div key={s.label} className="slide5__panel-stat">
                    <span className="slide5__panel-stat-val gold-text">{s.val}</span>
                    <span className="slide5__panel-stat-label">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right image */}
            <div className="slide5__panel-image">
              {current.img ? (
                <img
                  src={current.img}
                  alt={current.name}
                  className="slide5__panel-img"
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <div className="slide5__panel-no-img">
                  <div className="slide5__ent-grid">
                    {[
                      { icon: '🎬', label: '14-Screen Cinema' },
                      { icon: '⛳', label: 'Mini Golf' },
                      { icon: '🔐', label: 'Escape Rooms' },
                      { icon: '🎤', label: 'Comedy Clubs' },
                      { icon: '🎳', label: 'Bowling Alley' },
                      { icon: '🧗', label: 'Climbing Wall' },
                    ].map((e) => (
                      <div key={e.label} className="slide5__ent-item glass-card">
                        <span className="slide5__ent-icon">{e.icon}</span>
                        <span className="slide5__ent-label">{e.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Why it matters */}
      <div className="container">
        <AnimateIn>
          <div className="slide5__why glass-card">
            <div className="slide5__why-icon">💡</div>
            <div>
              <h3>Why They Stay Longer. Why They <span className="gold-text">Spend More.</span></h3>
              <p>
                Entertainment destinations don't just drive footfall — they extend dwell time. Every 
                additional hour a visitor spends at MOA translates to an average of 17% higher spend 
                across retail, dining, and entertainment categories. No other mall creates this dynamic.
              </p>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  )
}
