import { useRef, useEffect } from 'react'
import StatCounter from '../components/StatCounter'
import AnimateIn from '../components/AnimateIn'
import './Slide2.css'

const stats = [
  { end: 40, suffix: 'M+', label: 'Annual Visitors', sub: 'More than Disneyland + Disney World combined' },
  { end: 520, suffix: '+', label: 'Brand Partners', sub: 'Global, national, and local retailers' },
  { end: 5.6, suffix: 'M', label: 'Square Feet', sub: 'Total leasable and experience space', decimals: 1 },
  { end: 50, suffix: '+', label: 'Restaurants', sub: 'From fast casual to fine dining' },
]

const demographics = [
  { label: 'Median Visitor Age', value: '34', icon: '👥' },
  { label: 'Median HH Income', value: '$72K', icon: '💰' },
  { label: 'Avg. Dwell Time', value: '3h+', icon: '⏱' },
  { label: 'States Represented', value: '50', icon: '🗺' },
  { label: 'Annual Int\'l Visitors', value: '6M+', icon: '✈️' },
  { label: 'Drive-to Market Reach', value: '150mi', icon: '🚗' },
]

export default function Slide2() {
  const videoRef = useRef(null)

  // Play/pause video based on IntersectionObserver (scroll-triggered)
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {})
        else video.pause()
      },
      { threshold: 0.2 }
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])
  return (
    <section id="slide-2" className="slide slide-2">
      {/* Scroll-triggered ambient background video */}
      <div className="slide2__video-bg" aria-hidden="true">
        <video
          ref={videoRef}
          className="slide2__video"
          muted
          loop
          playsInline
          preload="none"
        >
          <source src="https://cdn.mixkit.co/videos/preview/mixkit-people-walking-in-a-mall-4026-large.mp4" type="video/mp4" />
        </video>
        <div className="slide2__video-overlay" />
      </div>
      <div className="slide2__bg-accent" />

      <div className="container">
        <AnimateIn>
          <div className="slide2__header">
            <span className="section-label">The Numbers</span>
            <h2>Why <span className="gold-gradient-text">Mall of America</span></h2>
            <p className="slide2__intro">
              Not just the largest mall in America — a proven commercial platform 
              that delivers unmatched foot traffic, dwell time, and brand exposure.
            </p>
          </div>
        </AnimateIn>

        {/* Big stat counters */}
        <div className="slide2__stats-grid">
          {stats.map((stat, i) => (
            <AnimateIn key={stat.label} delay={i * 0.1}>
              <div className="slide2__stat-card glass-card" id={`stat-card-${i+1}`}>
                <div className="slide2__stat-number gold-gradient-text">
                  <StatCounter
                    end={stat.end}
                    suffix={stat.suffix}
                    duration={2200}
                    decimals={stat.decimals || 0}
                  />
                </div>
                <div className="slide2__stat-label">{stat.label}</div>
                <div className="slide2__stat-sub">{stat.sub}</div>
              </div>
            </AnimateIn>
          ))}
        </div>

        {/* Comparison callout */}
        <AnimateIn delay={0.2}>
          <div className="slide2__callout glass-card">
            <div className="slide2__callout-icon">🏆</div>
            <div className="slide2__callout-text">
              <h3>More Visitors Than Disneyland &amp; Disney World <span className="gold-text">Combined</span></h3>
              <p>
                With 40M+ annual visitors, Mall of America surpasses America's most famous theme parks — 
                making it the single most-visited destination in the United States.
              </p>
            </div>
            <div className="slide2__callout-sep" />
            <div className="slide2__callout-compare">
              <div className="slide2__compare-item">
                <span className="slide2__compare-val">40M+</span>
                <span className="slide2__compare-lbl gold-text">Mall of America</span>
              </div>
              <span className="slide2__compare-vs">vs</span>
              <div className="slide2__compare-item">
                <span className="slide2__compare-val">18M</span>
                <span className="slide2__compare-lbl">Disneyland</span>
              </div>
              <span className="slide2__compare-vs">+</span>
              <div className="slide2__compare-item">
                <span className="slide2__compare-val">12M</span>
                <span className="slide2__compare-lbl">Disney World</span>
              </div>
            </div>
          </div>
        </AnimateIn>

        {/* Demographics */}
        <AnimateIn delay={0.1}>
          <h3 className="slide2__demog-title">Who's Shopping Here</h3>
        </AnimateIn>
        <div className="slide2__demog-grid">
          {demographics.map((d, i) => (
            <AnimateIn key={d.label} delay={i * 0.07}>
              <div className="slide2__demog-card glass-card" id={`demog-card-${i+1}`}>
                <span className="slide2__demog-icon">{d.icon}</span>
                <span className="slide2__demog-value gold-text">{d.value}</span>
                <span className="slide2__demog-label">{d.label}</span>
              </div>
            </AnimateIn>
          ))}
        </div>

        {/* Location feature */}
        <AnimateIn delay={0.2}>
          <div className="slide2__location glass-card">
            <div className="slide2__location-text">
              <span className="section-label">Prime Location</span>
              <h3>Gateway to the <span className="gold-text">Twin Cities Market</span></h3>
              <p>
                Situated at the heart of the Midwest with direct light rail access from Minneapolis–St. Paul 
                International Airport. 3.2M people within a 60-minute drive. On-property Renaissance Hotel 
                and ample free parking for 12,000+ vehicles.
              </p>
              <ul className="slide2__location-list">
                <li><span className="slide2__check">✓</span> Direct MSP Airport Light Rail Connection</li>
                <li><span className="slide2__check">✓</span> 12,750 free parking spaces</li>
                <li><span className="slide2__check">✓</span> On-property Renaissance Hotel (500+ rooms)</li>
                <li><span className="slide2__check">✓</span> 3+ hour average visitor dwell time</li>
              </ul>
            </div>
            <div className="slide2__location-map">
              <div className="slide2__map-ring slide2__map-ring--1" />
              <div className="slide2__map-ring slide2__map-ring--2" />
              <div className="slide2__map-ring slide2__map-ring--3" />
              <div className="slide2__map-pin">
                <span className="slide2__map-label">MOA</span>
              </div>
              <div className="slide2__map-stat slide2__map-stat--1">
                <strong>60 mi</strong> catchment
              </div>
              <div className="slide2__map-stat slide2__map-stat--2">
                <strong>3.2M</strong> people
              </div>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  )
}
