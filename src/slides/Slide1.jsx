import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import heroImg from '../assets/moa_hero.webp'
import './Slide1.css'

const tickerItems = [
  '40M+ Annual Visitors',
  'Largest Mall in America',
  '520+ Brand Partners',
  '5.6M Square Feet',
  '#1 Tourist Destination in Minnesota',
  '7-Acre Indoor Theme Park',
  'Direct Light Rail Access',
  'On-Property Hotel',
]

export default function Slide1({ onNavigate }) {
  const tickerRef = useRef(null)
  const [videoError, setVideoError] = useState(false)

  return (
    <section id="slide-1" className="slide slide-1">
      {/* Background — autoplay video hero (PDF: video-first storytelling) */}
      <div className="slide1__bg">
        {videoError ? (
          /* Fallback image if video is blocked (e.g. uBlock Origin) */
          <img
            src={heroImg}
            alt="Mall of America interior"
            className="slide1__bg-img"
            fetchPriority="high"
            decoding="async"
          />
        ) : (
          <video
            className="slide1__bg-img"
            autoPlay
            muted
            loop
            playsInline
            poster={heroImg}
            aria-hidden="true"
            onError={() => setVideoError(true)}
          >
            <source src="https://videos.pexels.com/video-files/3209211/3209211-uhd_2560_1440_25fps.mp4" type="video/mp4" />
            <source src="https://cdn.mixkit.co/videos/preview/mixkit-people-walking-in-a-mall-4026-large.mp4" type="video/mp4" />
          </video>
        )}
        <div className="slide1__bg-overlay" />
        <div className="slide1__bg-gradient" />
      </div>

      {/* Particle overlay */}
      <div className="particle-overlay" />
      <div className="noise-overlay" />

      {/* Content */}
      <div className="slide1__content">
        <motion.div
          className="slide1__eyebrow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7, ease: [0.16,1,0.3,1] }}
        >
          <span className="section-label">Bloomington, Minnesota</span>
          <span className="slide1__dot" />
          <span className="section-label">Est. 1992</span>
        </motion.div>

        <motion.h1
          className="slide1__headline"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9, ease: [0.16,1,0.3,1] }}
        >
          The Most Visited
          <br />
          <span className="gold-gradient-text">Place in America.</span>
        </motion.h1>

        <motion.p
          className="slide1__sub"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.8, ease: [0.16,1,0.3,1] }}
        >
          More visitors annually than Disneyland and Disney World combined.
          <br />
          One address. Unlimited opportunity.
        </motion.p>

        {/* Stats row */}
        <motion.div
          className="slide1__stats"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.8, ease: [0.16,1,0.3,1] }}
        >
          {[
            { value: '40M+', label: 'Annual Visitors' },
            { value: '520+', label: 'Brand Partners' },
            { value: '5.6M', label: 'Square Feet' },
          ].map((stat) => (
            <div key={stat.label} className="slide1__stat">
              <span className="slide1__stat-value gold-gradient-text">{stat.value}</span>
              <span className="slide1__stat-label">{stat.label}</span>
            </div>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          className="slide1__ctas"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.25, duration: 0.7, ease: [0.16,1,0.3,1] }}
        >
          <button
            className="btn-primary"
            onClick={() => onNavigate(2)}
            id="slide1-explore-btn"
          >
            Explore the Opportunity
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button
            className="btn-ghost"
            onClick={() => onNavigate(6)}
            id="slide1-contact-btn"
          >
            Contact Us
          </button>
        </motion.div>
      </div>

      {/* Ticker */}
      <div className="slide1__ticker-wrap">
        <div className="slide1__ticker" aria-hidden="true">
          <div className="slide1__ticker-track">
            {[...tickerItems, ...tickerItems].map((item, i) => (
              <span key={i} className="slide1__ticker-item">
                {item} <span className="slide1__ticker-sep">·</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="slide1__scroll-cue"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
      >
        <div className="slide1__scroll-line" />
        <span>Scroll</span>
      </motion.div>
    </section>
  )
}
