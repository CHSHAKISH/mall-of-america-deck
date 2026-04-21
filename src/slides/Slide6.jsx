import { useState } from 'react'
import AnimateIn from '../components/AnimateIn'
import StatCounter from '../components/StatCounter'
import eventsImg from '../assets/moa_events.webp'
import './Slide6.css'

const ctaCards = [
  {
    id: 'venue',
    icon: '🎪',
    title: 'Book a Venue',
    desc: 'Host your next corporate event, product launch, concert, or activation at one of our world-class event spaces. Capacities from 200 to 12,000+.',
    cta: 'Inquire About Venue',
    color: 'var(--gold)',
  },
  {
    id: 'sponsor',
    icon: '🤝',
    title: 'Become a Sponsor',
    desc: 'Align your brand with the most visited retail destination on the planet. Title, Premier, and Associate partnership tiers available.',
    cta: 'Start a Sponsorship Conversation',
    color: '#7C6FF0',
  },
  {
    id: 'activate',
    icon: '⚡',
    title: 'Activate Your Brand',
    desc: 'Pop-up activations, sampling campaigns, immersive brand experiences. Reach 40M+ consumers where they\'re already engaged and receptive.',
    cta: 'Explore Activations',
    color: '#E87040',
  },
]

const eventTypes = [
  { icon: '🌟', label: 'Product Launches' },
  { icon: '🎵', label: 'Concerts & Live Music' },
  { icon: '🏢', label: 'Corporate Events' },
  { icon: '🎪', label: 'Pop Culture Activations' },
  { icon: '🎗️', label: 'Charity Events' },
  { icon: '👗', label: 'Fashion Shows' },
  { icon: '🎮', label: 'Gaming Tournaments' },
  { icon: '🎬', label: 'Film Premieres' },
]

const venues = [
  { name: 'North Garden', capacity: '5,000+', desc: 'Open-plan atrium event space with skylight ceiling and direct mall access.' },
  { name: 'Rotunda', capacity: '1,500+', desc: 'The iconic central hub — full 360° brand exposure, visible from all 4 levels.' },
  { name: 'East Broadway', capacity: '800+', desc: 'Walkable activation corridor connecting anchor stores and entertainment.' },
  { name: 'Expo Center', capacity: '12,000+', desc: 'Full convention-style format for trade shows, launches, and mega-events.' },
]

const CTA_DRAWER_MAP = {
  venue: 'events',
  sponsor: 'sponsorship',
  activate: 'leasing',
}

export default function Slide6({ onNavigate, openDrawer }) {
  const [formState, setFormState] = useState({ name: '', company: '', email: '', interest: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // In production this would send to a backend/email service
    setSubmitted(true)
  }

  return (
    <section id="slide-6" className="slide slide-6">
      {/* Hero */}
      <div className="slide6__hero">
        <img src={eventsImg} alt="Events and activations at Mall of America" className="slide6__hero-img" loading="lazy" decoding="async" />
        <div className="slide6__hero-overlay" />
        <div className="slide6__hero-content container">
          <AnimateIn>
            <span className="section-label">Events &amp; Platform</span>
            <h2>A Global Platform for <span className="gold-gradient-text">Your Brand</span></h2>
            <div className="slide6__hero-stats">
              <div className="slide6__hero-stat">
                <span className="slide6__hero-stat-val gold-gradient-text">
                  <StatCounter end={12000} suffix="+" duration={2500} />
                </span>
                <span className="slide6__hero-stat-label">Events Per Year</span>
              </div>
              <div className="slide6__hero-stat-div" />
              <div className="slide6__hero-stat">
                <span className="slide6__hero-stat-val gold-gradient-text">
                  <StatCounter end={40} suffix="M+" duration={2000} />
                </span>
                <span className="slide6__hero-stat-label">Annual Audience</span>
              </div>
              <div className="slide6__hero-stat-div" />
              <div className="slide6__hero-stat">
                <span className="slide6__hero-stat-val gold-gradient-text">4</span>
                <span className="slide6__hero-stat-label">Dedicated Venues</span>
              </div>
            </div>
          </AnimateIn>
        </div>
      </div>

      <div className="container slide6__body">
        {/* CTA Cards */}
        <div className="slide6__cta-cards">
          {ctaCards.map((card, i) => (
            <AnimateIn key={card.id} delay={i * 0.1}>
              <div
                className="slide6__cta-card glass-card"
                id={`event-cta-${card.id}`}
                style={{ '--card-color': card.color }}
              >
                <span className="slide6__cta-icon">{card.icon}</span>
                <h3 className="slide6__cta-title">{card.title}</h3>
                <p className="slide6__cta-desc">{card.desc}</p>
                <div className="slide6__cta-divider" />
                <button
                  className="slide6__cta-link"
                  onClick={() => openDrawer && openDrawer(CTA_DRAWER_MAP[card.id])}
                  id={`open-drawer-${card.id}`}
                >
                  {card.cta}
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </AnimateIn>
          ))}
        </div>

        {/* Event types */}
        <AnimateIn>
          <h3 className="slide6__section-title">Every Type of Event</h3>
        </AnimateIn>
        <div className="slide6__event-types">
          {eventTypes.map((e, i) => (
            <AnimateIn key={e.label} delay={i * 0.05}>
              <div className="slide6__event-type glass-card" id={`event-type-${i+1}`}>
                <span>{e.icon}</span>
                <span>{e.label}</span>
              </div>
            </AnimateIn>
          ))}
        </div>

        {/* Venue grid */}
        <AnimateIn delay={0.1}>
          <h3 className="slide6__section-title">Our Venues</h3>
        </AnimateIn>
        <div className="slide6__venues">
          {venues.map((v, i) => (
            <AnimateIn key={v.name} delay={i * 0.1}>
              <div className="slide6__venue glass-card" id={`venue-${i+1}`}>
                <div className="slide6__venue-cap">
                  <span className="slide6__venue-cap-val gold-text">{v.capacity}</span>
                  <span className="slide6__venue-cap-label">Capacity</span>
                </div>
                <div>
                  <h3 className="slide6__venue-name">{v.name}</h3>
                  <p className="slide6__venue-desc">{v.desc}</p>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>

        {/* Contact form */}
        <AnimateIn delay={0.1}>
          <div className="slide6__contact" id="slide6-contact">
            <div className="slide6__contact-left">
              <span className="section-label">Get in Touch</span>
              <h2>Let's Build Something <span className="gold-gradient-text">Remarkable</span></h2>
              <p>
                Whether you're exploring a leasing opportunity, planning a brand activation, 
                or looking to host a world-class event — our team is ready to help you craft 
                the perfect partnership.
              </p>
              <ul className="slide6__contact-perks">
                <li><span className="gold-text">✓</span> Dedicated relationship manager assigned</li>
                <li><span className="gold-text">✓</span> Response within 24 business hours</li>
                <li><span className="gold-text">✓</span> Custom proposals tailored to your goals</li>
              </ul>
            </div>

            <div className="slide6__contact-form-wrap">
              {submitted ? (
                <div className="slide6__success glass-card">
                  <div className="slide6__success-icon">✅</div>
                  <h3>Message Received!</h3>
                  <p>Thank you for your interest. Our team will reach out within 24 business hours.</p>
                </div>
              ) : (
                <form
                  className="slide6__form glass-card"
                  onSubmit={handleSubmit}
                  aria-label="Contact form"
                >
                  <div className="slide6__form-row">
                    <div className="slide6__form-group">
                      <label htmlFor="contact-name">Full Name</label>
                      <input
                        id="contact-name"
                        type="text"
                        placeholder="Jane Smith"
                        required
                        value={formState.name}
                        onChange={e => setFormState(s => ({ ...s, name: e.target.value }))}
                      />
                    </div>
                    <div className="slide6__form-group">
                      <label htmlFor="contact-company">Company</label>
                      <input
                        id="contact-company"
                        type="text"
                        placeholder="Acme Brands Inc."
                        required
                        value={formState.company}
                        onChange={e => setFormState(s => ({ ...s, company: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="slide6__form-group">
                    <label htmlFor="contact-email">Email Address</label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="jane@acmebrands.com"
                      required
                      value={formState.email}
                      onChange={e => setFormState(s => ({ ...s, email: e.target.value }))}
                    />
                  </div>

                  <div className="slide6__form-group">
                    <label htmlFor="contact-interest">I'm interested in...</label>
                    <select
                      id="contact-interest"
                      required
                      value={formState.interest}
                      onChange={e => setFormState(s => ({ ...s, interest: e.target.value }))}
                    >
                      <option value="">Select an opportunity</option>
                      <option value="retail-leasing">Retail Leasing</option>
                      <option value="fb-leasing">F&B / Dining Partnership</option>
                      <option value="sponsorship">Sponsorship / Brand Partnership</option>
                      <option value="events">Events &amp; Venue Booking</option>
                      <option value="activation">Brand Activation / Pop-Up</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="slide6__form-group">
                    <label htmlFor="contact-message">Tell us more</label>
                    <textarea
                      id="contact-message"
                      placeholder="Share a bit about your goals and timeline..."
                      rows={4}
                      value={formState.message}
                      onChange={e => setFormState(s => ({ ...s, message: e.target.value }))}
                    />
                  </div>

                  <button type="submit" className="btn-primary slide6__submit" id="contact-submit-btn">
                    Send My Inquiry
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </form>
              )}
            </div>
          </div>
        </AnimateIn>
      </div>

      {/* Footer strip */}
      <footer className="slide6__footer">
        <div className="container slide6__footer-inner">
          <div className="slide6__footer-logo">
            <span className="slide6__footer-logo-mark">MOA</span>
            <span>Mall of America<sup>®</sup></span>
          </div>
          <p className="slide6__footer-copy">
            60 E Broadway, Bloomington, MN 55425 &nbsp;·&nbsp; mallofamerica.com &nbsp;·&nbsp; © {new Date().getFullYear()} Mall of America
          </p>
          <p className="slide6__footer-disclaimer">
            This is an interactive sales deck created for demonstration purposes.
          </p>
        </div>
      </footer>
    </section>
  )
}
