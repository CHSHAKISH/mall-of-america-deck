import { useState } from 'react'
import { motion } from 'framer-motion'
import './EventsModule.css'

const venues = [
  {
    id: 'north-garden',
    name: 'North Garden',
    capacity: '5,000+',
    sqft: '42,000',
    icon: '🌿',
    desc: 'The crown jewel of MOA event spaces. A stunning open-plan atrium with a skylight ceiling, natural light, and direct mall access — perfect for trade shows, fashion events, and large corporate galas.',
    specs: [
      { label: 'Capacity', val: '5,000+ standing / 2,500 seated' },
      { label: 'Size', val: '42,000 sq ft' },
      { label: 'AV', val: 'Integrated LED walls, 200K lumen projection, spatial audio' },
      { label: 'Power', val: '400-amp 3-phase service, distributed drops' },
      { label: 'Loading', val: 'Direct freight elevator access, dock-height loading' },
      { label: 'Internet', val: 'Managed gigabit WiFi, private VLAN available' },
    ],
    formats: ['Trade Shows', 'Galas & Banquets', 'Product Launches', 'Fashion Events', 'Award Shows'],
  },
  {
    id: 'rotunda',
    name: 'The Rotunda',
    capacity: '1,500+',
    sqft: '12,000',
    icon: '⭕',
    desc: 'MOA\'s most iconic activation space. A dramatic circular atrium visible from all 4 levels, delivering 360° brand exposure to every shopper in the mall. Unmissable.',
    specs: [
      { label: 'Capacity', val: '1,500+ standing / 600 seated' },
      { label: 'Size', val: '12,000 sq ft floor + 4-level sightlines' },
      { label: 'AV', val: 'Central LED halo rig, ambient audio zones, spotlight array' },
      { label: 'Visibility', val: 'Seen from all 520+ storefronts across 4 levels' },
      { label: 'Access', val: 'Center-mall positioning — maximum foot traffic' },
      { label: 'Power', val: '200-amp service, custom power drops available' },
    ],
    formats: ['Brand Activations', 'Press Events', 'Pop-Up Experiences', 'Sampling Campaigns', 'Stunts & PR Moments'],
  },
  {
    id: 'east-broadway',
    name: 'East Broadway',
    capacity: '800+',
    sqft: '8,500',
    icon: '🛣️',
    desc: 'A premium walkable activation corridor connecting major anchor stores. Ideal for multi-touchpoint brand journeys, experiential retail, and sequential consumer engagement.',
    specs: [
      { label: 'Capacity', val: '800+ active dwell' },
      { label: 'Size', val: '8,500 sq ft linear footprint' },
      { label: 'AV', val: 'Digital signage network, overhead audio, custom install possible' },
      { label: 'Traffic', val: 'Primary corridor — 40%+ of total mall flow' },
      { label: 'Adjacencies', val: 'Nordstrom, Apple, Coach, Sephora' },
      { label: 'Duration', val: 'Activations from 1 day to 12 months' },
    ],
    formats: ['Retail Roadshows', 'Sampling & Demos', 'Artist Meet & Greets', 'Gaming Activations', 'Interactive Installs'],
  },
  {
    id: 'expo-center',
    name: 'Expo Center',
    capacity: '12,000+',
    sqft: '120,000',
    icon: '🏟️',
    desc: 'The largest event format at MOA. Convention-style flexible space capable of hosting mega-events, large-scale trade fairs, multi-day conferences, and arena-style entertainment.',
    specs: [
      { label: 'Capacity', val: '12,000+ multi-format' },
      { label: 'Size', val: '120,000 sq ft divisible space' },
      { label: 'AV', val: 'Full concert-quality PA, 500K lumen laser projection, LED grid' },
      { label: 'Power', val: '1,200-amp 3-phase, distributed throughout' },
      { label: 'Loading', val: '4 double-wide dock doors, 24ft clear height' },
      { label: 'Internet', val: 'Dedicated 10Gb fiber, 1,000+ AP WiFi mesh' },
    ],
    formats: ['Conventions & Trade Shows', 'Concerts & Entertainment', 'Multi-Day Conferences', 'Mega Product Launches', 'Auto & Boat Shows'],
  },
]

const eventCategories = [
  {
    icon: '🏢',
    title: 'Corporate Events',
    desc: 'Annual meetings, incentive programs, team-building, executive retreats. Catering, AV, and event management partners on-property.',
    examples: ['Annual Shareholder Meetings', 'Incentive Gala Dinners', 'Division-Wide Town Halls'],
  },
  {
    icon: '🚀',
    title: 'Product Launches',
    desc: 'Command national attention. MOA\'s locations ensure press coverage, consumer reach, and viral social content for your launch.',
    examples: ['Automotive Unveils', 'Consumer Tech Drops', 'Fashion Collection Debuts'],
  },
  {
    icon: '🎵',
    title: 'Concerts & Entertainment',
    desc: 'From intimate pop-up performances to 12,000+ arena shows. MOA has hosted artists across every genre with turnkey production.',
    examples: ['Emerging Artist Showcases', 'Holiday Concert Series', 'Arena-Style Headliner Shows'],
  },
  {
    icon: '🎪',
    title: 'Pop Culture Activations',
    desc: 'Immersive fan experiences, gaming conventions, IP launches, limited-edition brand moments. MOA is built for cultural moments.',
    examples: ['Gaming Tournaments', 'Anime & Fan Conventions', 'Streaming Show Premieres'],
  },
]

export default function EventsModule() {
  const [activeVenue, setActiveVenue] = useState('north-garden')
  const venue = venues.find(v => v.id === activeVenue)

  return (
    <div className="events-module">
      {/* Header */}
      <div className="module-header">
        <div className="module-header__badge">🎪 Events & Venues</div>
        <h1 className="module-header__title">
          Host the Unforgettable at <span className="gold-gradient-text">Mall of America</span>
        </h1>
        <p className="module-header__sub">
          12,000+ events per year. 40M captive consumers. Four world-class venues. 
          One legendary address for every type of event imaginable.
        </p>
      </div>

      {/* Quick stats */}
      <div className="module-stats-row">
        {[
          { val: '12,000+', label: 'Events Per Year' },
          { val: '4', label: 'Dedicated Venues' },
          { val: '120K', label: 'Max Sq Ft' },
          { val: '12,000+', label: 'Max Capacity' },
          { val: '365', label: 'Days Available' },
        ].map(s => (
          <div className="module-stat glass-card" key={s.label}>
            <span className="module-stat__val gold-gradient-text">{s.val}</span>
            <span className="module-stat__label">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Venue explorer */}
      <div className="events-module__section">
        <h2 className="events-module__section-title">Our Venues</h2>
        <div className="venue-explorer">
          {/* Venue tabs */}
          <div className="venue-explorer__tabs" role="tablist">
            {venues.map(v => (
              <button
                key={v.id}
                className={`venue-tab ${activeVenue === v.id ? 'venue-tab--active' : ''}`}
                onClick={() => setActiveVenue(v.id)}
                role="tab"
                aria-selected={activeVenue === v.id}
                id={`venue-tab-${v.id}`}
              >
                <span className="venue-tab__icon">{v.icon}</span>
                <span className="venue-tab__name">{v.name}</span>
                <span className="venue-tab__cap">{v.capacity}</span>
              </button>
            ))}
          </div>

          {/* Venue detail */}
          <motion.div
            key={activeVenue}
            className="venue-detail glass-card"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="venue-detail__top">
              <div className="venue-detail__icon-wrap">{venue.icon}</div>
              <div>
                <h3 className="venue-detail__name">{venue.name}</h3>
                <p className="venue-detail__desc">{venue.desc}</p>
              </div>
            </div>

            <div className="venue-detail__specs">
              {venue.specs.map(s => (
                <div className="venue-detail__spec" key={s.label}>
                  <span className="venue-detail__spec-label">{s.label}</span>
                  <span className="venue-detail__spec-val">{s.val}</span>
                </div>
              ))}
            </div>

            <div className="venue-detail__formats">
              <span className="venue-detail__formats-label">Ideal for:</span>
              {venue.formats.map(f => (
                <span className="venue-detail__format-tag" key={f}>{f}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Event categories */}
      <div className="events-module__section">
        <h2 className="events-module__section-title">Every Type of Event</h2>
        <div className="event-categories">
          {eventCategories.map((cat, i) => (
            <div className="event-cat-card glass-card" key={cat.title} id={`event-cat-${i+1}`}>
              <div className="event-cat-card__icon">{cat.icon}</div>
              <h3 className="event-cat-card__title">{cat.title}</h3>
              <p className="event-cat-card__desc">{cat.desc}</p>
              <ul className="event-cat-card__examples">
                {cat.examples.map(ex => (
                  <li key={ex}>
                    <span className="gold-text">→</span> {ex}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Booking CTA */}
      <div className="module-cta-block">
        <div className="module-cta-block__text">
          <h2>Ready to Book Your Event?</h2>
          <p>
            Our events team will guide you from initial inquiry to a fully executed production. 
            All venue bookings include a dedicated event coordinator, vendor coordination, 
            and on-site support.
          </p>
        </div>
        <a
          href="mailto:events@mallofamerica.com"
          className="btn-primary"
          id="events-booking-cta"
        >
          Book a Venue →
        </a>
      </div>
    </div>
  )
}
