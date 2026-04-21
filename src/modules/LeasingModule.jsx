import { useState } from 'react'
import { motion } from 'framer-motion'
import './EventsModule.css'

const leasingCategories = [
  {
    id: 'luxury',
    icon: '💎',
    label: 'Luxury & Designer',
    badge: 'Premium Positioning',
    title: 'The International Luxury Wing',
    pitch: `MOA's curated luxury district is home to America's most prestigious brands. 
With a clientele boasting median household incomes well above the national average and 
a strong international visitor base — including 6M+ international guests annually — 
this is the rare venue where luxury truly belongs.`,
    specs: [
      { key: 'Available Sizes', val: '1,500 – 6,000 sq ft' },
      { key: 'Avg. Annual Traffic', val: '12M+ luxury-focus footfall' },
      { key: 'Int\'l Visitor Share', val: '15% of total visitors' },
      { key: 'Lease Terms', val: '3–10 years, flexible' },
      { key: 'Buildout Support', val: 'Tenant allowance available' },
      { key: 'Adjacencies', val: 'Coach, Nordstrom, Michael Kors, Tory Burch' },
    ],
    visualTitle: 'Who\'s Already Here',
    visualDesc: 'The luxury wing commands premium foot traffic from aspirational shoppers and confirmed luxury buyers alike.',
    brands: ['Coach', 'Michael Kors', 'Tory Burch', 'Pandora', 'Fossil', 'Brighton'],
    cta: 'Inquire About Luxury Space',
  },
  {
    id: 'flagship',
    icon: '🏛️',
    label: 'Flagship Retail',
    badge: 'Maximum Visibility',
    title: 'Make Your Flagship Statement',
    pitch: `A flagship location at MOA is not just a store — it's a brand monument. 
Positioned to receive unmatched foot traffic from 40M+ annual visitors across all 4 levels 
of the mall, flagship storefronts at MOA attract national media attention and establish 
instant brand credibility across every market in America.`,
    specs: [
      { key: 'Available Sizes', val: '2,500 – 15,000 sq ft' },
      { key: 'Prime Corridors', val: 'North Garden, Rotunda adjacent' },
      { key: 'Anchor Adjacencies', val: 'Apple, Nike, H&M, Zara' },
      { key: 'Foot Traffic', val: '40M+ annual pass-bys' },
      { key: 'Lease Terms', val: '5–15 years, NNN' },
      { key: 'Buildout', val: 'White box + tenant allowance' },
    ],
    visualTitle: 'The Flagship Advantage',
    visualDesc: 'Flagship brands at MOA report 30–40% higher brand awareness lift post-launch versus traditional mall locations.',
    brands: ['Apple', 'Nike', 'Zara', 'H&M', 'Gap', 'Uniqlo'],
    cta: 'Inquire About Flagship Space',
  },
  {
    id: 'midtier',
    icon: '🛍️',
    label: 'Mid-Tier Retail',
    badge: 'High Volume',
    title: 'The Engine of MOA\'s Retail Mix',
    pitch: `With 520+ brands across every category, MOA's mid-tier retail floor drives the majority 
of total retail transaction volume. If your brand is ready to capture America's most diverse 
and engaged shopping audience, the right space at MOA puts you at the center of it all.`,
    specs: [
      { key: 'Available Sizes', val: '800 – 5,000 sq ft' },
      { key: 'Target Categories', val: 'Fashion, beauty, lifestyle, accessories' },
      { key: 'Avg. Dwell Time', val: '3+ hours per visitor' },
      { key: 'Lease Terms', val: '1–5 years, gross or NNN' },
      { key: 'Move-in Ready', val: 'Turnkey spaces available' },
      { key: 'Traffic', val: '40M annual — all demographics' },
    ],
    visualTitle: 'Category Leaders Here',
    visualDesc: 'Every major fashion and lifestyle category is represented — giving your brand a proven ecosystem of customer spend.',
    brands: ['Forever 21', 'Bath & Body Works', 'Claire\'s', 'Spencer\'s', 'Journeys', 'Sunglass Hut'],
    cta: 'Inquire About Retail Space',
  },
  {
    id: 'fb',
    icon: '🍽️',
    label: 'F&B / Dining',
    badge: 'Dwell Time Driver',
    title: 'Own a Dining Destination',
    pitch: `Dining at MOA is not an afterthought — it's a destination. With 50+ restaurants and 
3+ hours of average dwell time, food drives stay time which drives retail spend. MOA actively 
curates its dining mix to fill culinary gaps and welcome exciting new concepts that enhance 
the overall visitor experience.`,
    specs: [
      { key: 'Available Formats', val: 'QSR, casual, polished casual, bar' },
      { key: 'Available Sizes', val: '500 – 8,000 sq ft' },
      { key: 'Food Court', val: 'Updated, multi-concept food hall' },
      { key: 'Adjacent Hotels', val: 'Renaissance Hotel — 500 rooms' },
      { key: 'Peak Hours', val: 'Lunch 11–2pm, Dinner 5–8pm' },
      { key: 'Lease Terms', val: '3–10 years, various structures' },
    ],
    visualTitle: 'The Dining Ecosystem',
    visualDesc: 'MOA\'s dining mix spans 15+ cuisine categories, serving locals, tourists, and hotel guests year-round.',
    brands: ['Shake Shack', 'Starbucks', 'Raising Cane\'s', 'Twin City Grill', 'Rock Bottom', 'Pizza Luce'],
    cta: 'Inquire About F&B Space',
  },
  {
    id: 'popup',
    icon: '⚡',
    label: 'Pop-Up & Short-Term',
    badge: 'High Flexibility',
    title: 'Test the Market. Launch the Product.',
    pitch: `A MOA pop-up gives you access to 40M+ annual visitors with zero long-term commitment. 
Whether you're a DTC brand proving brick-and-mortar viability, an established brand testing 
a new market, or an artist launching a limited drop — MOA's short-term spaces are designed 
for maximum impact in minimum time.`,
    specs: [
      { key: 'Available Sizes', val: '200 – 1,500 sq ft' },
      { key: 'Minimum Term', val: '30 days' },
      { key: 'Maximum Term', val: '12 months' },
      { key: 'Move-in Time', val: 'As fast as 48 hours' },
      { key: 'Formats', val: 'Kiosk, inline store, experience zone' },
      { key: 'Locations', val: 'High-traffic corridors & rotunda adjacencies' },
    ],
    visualTitle: 'Who Uses Pop-Ups',
    visualDesc: 'From DTC e-commerce brands to record labels, pop-ups at MOA deliver outsized results in condensed windows.',
    brands: ['DTC Brands', 'Record Labels', 'Studios', 'Sports Teams', 'Luxury Brands', 'Artist Merch'],
    cta: 'Inquire About Pop-Up Space',
  },
]

const leasingBenefits = [
  { icon: '📈', title: 'Proven Traffic', desc: '40M annual visitors — guaranteed footfall no other US address can match.' },
  { icon: '🎯', title: 'Premium Demographics', desc: '$72K median HH income. Young, high-earning, brand-loyal visitors.' },
  { icon: '🌍', title: 'Global Exposure', desc: '6M+ international visitors bring your brand to the world stage.' },
  { icon: '🏨', title: 'On-Property Hotel', desc: '500+ room Renaissance Hotel drives extended stay and multi-visit patterns.' },
  { icon: '✈️', title: 'Airport Access', desc: 'Direct light rail from MSP airport — tourist traffic built in.' },
  { icon: '🎢', title: 'Entertainment Draws', desc: 'Nickelodeon Universe, SEA LIFE, and 12K+ events drive incremental traffic.' },
]

export default function LeasingModule() {
  const [activeCategory, setActiveCategory] = useState('luxury')
  const cat = leasingCategories.find(c => c.id === activeCategory)

  return (
    <div className="leasing-module">
      {/* Header */}
      <div className="module-header">
        <div className="module-header__badge">🏪 Retail Leasing</div>
        <h1 className="module-header__title">
          Plant Your Flag at <span className="gold-gradient-text">America's #1 Address</span>
        </h1>
        <p className="module-header__sub">
          Five distinct leasing categories. One unbeatable location. Whether you're launching 
          a flagship, opening your first brick-and-mortar, or expanding your dining footprint — 
          MOA has the right space, the right terms, and the right audience.
        </p>
      </div>

      {/* Category tabs */}
      <div className="leasing-tabs" role="tablist" aria-label="Leasing categories">
        {leasingCategories.map(cat => (
          <button
            key={cat.id}
            className={`leasing-tab ${activeCategory === cat.id ? 'leasing-tab--active' : ''}`}
            onClick={() => setActiveCategory(cat.id)}
            role="tab"
            aria-selected={activeCategory === cat.id}
            id={`leasing-tab-${cat.id}`}
          >
            {cat.icon} {cat.label}
          </button>
        ))}
      </div>

      {/* Category panel */}
      <motion.div
        key={activeCategory}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="leasing-panel">
          <div className="leasing-panel__info">
            <span className="leasing-panel__badge">{cat.badge}</span>
            <h2 className="leasing-panel__title">{cat.title}</h2>
            <p className="leasing-panel__pitch">{cat.pitch}</p>
            <div className="leasing-panel__specs">
              {cat.specs.map(s => (
                <div className="leasing-spec" key={s.key}>
                  <span className="leasing-spec__key">{s.key}</span>
                  <span className="leasing-spec__val">{s.val}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="leasing-panel__visual">
            <div className="leasing-panel__visual-icon">{cat.icon}</div>
            <h3>{cat.visualTitle}</h3>
            <p>{cat.visualDesc}</p>
            <div className="leasing-panel__brands">
              {cat.brands.map(b => (
                <span className="leasing-brand-tag" key={b}>{b}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Category CTA */}
        <div className="module-cta-block" style={{ marginBottom: '48px' }}>
          <div className="module-cta-block__text">
            <h2>Interested in {cat.label}?</h2>
            <p>Connect with our leasing team to explore available spaces, discuss terms, and receive a custom proposal.</p>
          </div>
          <a
            href="mailto:leasing@mallofamerica.com"
            className="btn-primary"
            id={`leasing-cta-${cat.id}`}
          >
            {cat.cta} →
          </a>
        </div>
      </motion.div>

      {/* Why lease at MOA */}
      <div className="events-module__section">
        <h2 className="leasing-module__section-title">Why Lease at MOA</h2>
        <div className="leasing-benefits">
          {leasingBenefits.map((b, i) => (
            <div className="leasing-benefit" key={b.title} id={`leasing-benefit-${i+1}`}>
              <div className="leasing-benefit__icon">{b.icon}</div>
              <div className="leasing-benefit__title">{b.title}</div>
              <div className="leasing-benefit__desc">{b.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Final CTA */}
      <div className="module-cta-block">
        <div className="module-cta-block__text">
          <h2>Ready to Discuss Availability?</h2>
          <p>
            Our leasing team will respond within 24 business hours with available space options, 
            preliminary term sheets, and a custom proposal tailored to your brand.
          </p>
        </div>
        <a
          href="mailto:leasing@mallofamerica.com"
          className="btn-primary"
          id="leasing-final-cta"
        >
          Inquire About Availability →
        </a>
      </div>
    </div>
  )
}
