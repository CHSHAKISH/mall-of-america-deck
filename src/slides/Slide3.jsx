import AnimateIn from '../components/AnimateIn'
import retailImg from '../assets/moa_retail.webp'
import './Slide3.css'

const categories = [
  { name: 'Luxury & Designer', icon: '💎', count: '40+', brands: 'Nordstrom, Coach, Michael Kors, Tory Burch' },
  { name: 'Fashion & Apparel', icon: '👗', count: '120+', brands: 'Zara, H&M, Forever 21, Gap, Uniqlo' },
  { name: 'Beauty & Wellness', icon: '✨', count: '35+', brands: 'Sephora, MAC, Bath & Body Works, Ulta' },
  { name: 'Electronics & Tech', icon: '📱', count: '20+', brands: 'Apple Store, Microsoft, Samsung' },
  { name: 'Sports & Outdoors', icon: '🏀', count: '25+', brands: 'Nike, Adidas, REI, Under Armour' },
  { name: 'Kids & Family', icon: '🧸', count: '50+', brands: 'LEGO, Disney, Build-A-Bear, Justice' },
  { name: 'Home & Lifestyle', icon: '🏠', count: '30+', brands: 'Pottery Barn, Crate & Barrel, Williams-Sonoma' },
  { name: 'Jewelry & Accessories', icon: '💍', count: '15+', brands: 'Kay Jewelers, Pandora, Zales' },
]

const opportunities = [
  {
    id: 'flagship',
    title: 'Flagship Store',
    desc: 'Command the attention of 40M+ annual visitors with America\'s most iconic retail address. Statement storefronts available on high-traffic corridors.',
    from: '2,500',
    unit: 'sq ft+',
    badge: 'Most Sought After',
  },
  {
    id: 'popup',
    title: 'Pop-Up & Temporary',
    desc: 'Test new markets, launch products, or activate campaigns in high-footfall zones. Flexible lease terms from 30 days to 12 months.',
    from: '200',
    unit: 'sq ft+',
    badge: 'High Flexibility',
  },
  {
    id: 'luxury',
    title: 'International Luxury Wing',
    desc: 'An exclusive curated district for premium and luxury brands. Elevated environment, discerning clientele, premium adjacencies.',
    from: '1,000',
    unit: 'sq ft+',
    badge: 'Premium Positioning',
  },
]

export default function Slide3({ onNavigate, openLeasing }) {
  return (
    <section id="slide-3" className="slide slide-3">
      <div className="slide3__hero">
        <img src={retailImg} alt="Mall of America luxury retail corridor" className="slide3__hero-img" loading="lazy" decoding="async" />
        <div className="slide3__hero-overlay" />
        <div className="slide3__hero-content container">
          <AnimateIn>
            <span className="section-label">Retail &amp; Leasing</span>
            <h2>America's Most <span className="gold-gradient-text">Powerful</span> Retail Address</h2>
            <p className="slide3__hero-sub">
              520+ stores across 5.6M sq ft. Every format. Every category. Every opportunity.
            </p>
          </AnimateIn>
        </div>
      </div>

      <div className="container slide3__body">
        {/* Category Grid */}
        <AnimateIn>
          <h3 className="slide3__section-title">The Retail Ecosystem</h3>
        </AnimateIn>
        <div className="slide3__categories">
          {categories.map((cat, i) => (
            <AnimateIn key={cat.name} delay={i * 0.06}>
              <div className="slide3__cat-card glass-card" id={`retail-cat-${i+1}`}>
                <span className="slide3__cat-icon">{cat.icon}</span>
                <span className="slide3__cat-count gold-text">{cat.count}</span>
                <span className="slide3__cat-name">{cat.name}</span>
                <span className="slide3__cat-brands">{cat.brands}</span>
              </div>
            </AnimateIn>
          ))}
        </div>

        {/* Leasing Opportunities */}
        <AnimateIn delay={0.1}>
          <div className="slide3__opp-header">
            <h3>Leasing Opportunities</h3>
            <p>Find the right format for your brand at the right address in America.</p>
          </div>
        </AnimateIn>
        <div className="slide3__opportunities">
          {opportunities.map((opp, i) => (
            <AnimateIn key={opp.id} delay={i * 0.1}>
              <div className="slide3__opp-card glass-card" id={`leasing-opp-${opp.id}`}>
                {opp.badge && <span className="slide3__opp-badge">{opp.badge}</span>}
                <h3 className="slide3__opp-title">{opp.title}</h3>
                <p className="slide3__opp-desc">{opp.desc}</p>
                <div className="slide3__opp-size">
                  <span className="slide3__opp-from">From</span>
                  <span className="slide3__opp-val gold-text">{opp.from}</span>
                  <span className="slide3__opp-unit">{opp.unit}</span>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>

        {/* CTA banner */}
        <AnimateIn delay={0.2}>
          <div className="slide3__cta-banner" id="retail-cta-banner">
            <div className="slide3__cta-text">
              <h3>Ready to Plant Your Flag?</h3>
              <p>Our leasing team will work with you to identify the right space, the right terms, and the right strategy for your brand.</p>
            </div>
            <button
              className="btn-primary"
              onClick={() => openLeasing ? openLeasing() : onNavigate(6)}
              id="retail-leasing-btn"
            >
              Explore Leasing
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </AnimateIn>
      </div>
    </section>
  )
}
