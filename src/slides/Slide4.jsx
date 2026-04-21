import AnimateIn from '../components/AnimateIn'
import StatCounter from '../components/StatCounter'
import diningImg from '../assets/moa_dining.webp'
import './Slide4.css'

const diningCategories = [
  { icon: '🍝', name: 'Italian & Mediterranean', examples: 'Buca di Beppo, Olive Garden' },
  { icon: '🍣', name: 'Asian & Pacific Rim', examples: 'Hachi, Sushi Restaurants' },
  { icon: '🥩', name: 'American Steakhouse', examples: 'Twin City Grill, Rock Bottom' },
  { icon: '🍕', name: 'Pizza & Casual', examples: 'Pizza Luce, Blaze Pizza' },
  { icon: '🍔', name: 'Burgers & Fast Casual', examples: 'Shake Shack, Five Guys, Raising Cane\'s' },
  { icon: '☕', name: 'Coffee & Bakeries', examples: 'Starbucks, Caribou Coffee' },
  { icon: '🍦', name: 'Desserts & Sweets', examples: 'Auntie Anne\'s, Cinnabon, Cold Stone' },
  { icon: '🥗', name: 'Healthy & Fresh', examples: 'Freshii, Cosi, Jamba Juice' },
]

export default function Slide4({ onNavigate }) {
  return (
    <section id="slide-4" className="slide slide-4">
      <div className="slide4__split">
        {/* Left: Image */}
        <div className="slide4__image-col">
          <div className="slide4__image-wrap">
            <img src={diningImg} alt="Upscale dining at Mall of America" className="slide4__img" loading="lazy" decoding="async" />
            <div className="slide4__image-overlay" />
            <div className="slide4__image-stat glass-card">
              <span className="slide4__image-stat-val gold-gradient-text">
                <StatCounter end={50} suffix="+" duration={2000} />
              </span>
              <span className="slide4__image-stat-label">Restaurants</span>
            </div>
          </div>
        </div>

        {/* Right: Content */}
        <div className="slide4__content-col">
          <AnimateIn direction="left">
            <span className="section-label">Dining &amp; Lifestyle</span>
            <h2>Dining as a <span className="gold-gradient-text">Destination</span></h2>
            <p className="slide4__intro">
              50+ restaurants spanning 3 floors and every cuisine imaginable. 
              From flagship fine dining to beloved quick-serve concepts — all designed 
              to keep visitors on-property longer and spending more.
            </p>
          </AnimateIn>

          {/* Dwell time stat */}
          <AnimateIn delay={0.15} direction="left">
            <div className="slide4__dwell-card glass-card">
              <div className="slide4__dwell-viz">
                <div className="slide4__dwell-bar" style={{ '--pct': '65%' }}>
                  <span className="slide4__dwell-tip">3h+</span>
                </div>
              </div>
              <div className="slide4__dwell-text">
                <h3 className="gold-text">3+ Hour Average Dwell Time</h3>
                <p>
                  Visitors who dine at MOA stay 42% longer than those who don't — 
                  translating directly to higher basket sizes across all retail categories.
                </p>
              </div>
            </div>
          </AnimateIn>

          {/* Partner CTA */}
          <AnimateIn delay={0.3} direction="left">
            <div className="slide4__partner-cta">
              <p className="slide4__partner-text">
                <strong className="gold-text">Become MOA's Next Dining Partner</strong>
                <br />
                Capture a share of our 40M annual visitors. Premium F&amp;B spaces available across formats.
              </p>
              <button
                className="btn-primary"
                onClick={() => onNavigate(6)}
                id="slide4-dining-cta"
              >
                Inquire About F&B Space
              </button>
            </div>
          </AnimateIn>
        </div>
      </div>

      {/* Cuisine categories */}
      <div className="container slide4__categories-section">
        <AnimateIn>
          <h3 className="slide4__cat-title">Every Cuisine. Every Occasion.</h3>
        </AnimateIn>
        <div className="slide4__categories">
          {diningCategories.map((cat, i) => (
            <AnimateIn key={cat.name} delay={i * 0.07}>
              <div className="slide4__cat-card glass-card" id={`dining-cat-${i+1}`}>
                <span className="slide4__cat-icon">{cat.icon}</span>
                <span className="slide4__cat-name">{cat.name}</span>
                <span className="slide4__cat-examples">{cat.examples}</span>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  )
}
