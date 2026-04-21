import './EventsModule.css'

const tiers = [
  {
    id: 'title',
    name: 'Title Partner',
    icon: '👑',
    tagline: 'The most visible brand in the most visited place in America.',
    color: '#C9A84C',
    featured: false,
    perks: [
      'Exclusive naming rights for one signature MOA event or venue',
      'Full Rotunda branding rights for up to 90 days/year',
      'Custom multi-touchpoint experience design across the property',
      'Priority scheduling for all owned activations',
      'Digital takeover across all 2,000+ in-mall digital screens',
      'Co-branded social campaign to 4M+ MOA followers',
      'Annual media value: $2M+ earned media equivalency',
      'Dedicated executive relationship management and monthly reporting',
      'Staff and security coordination for all activations',
    ],
  },
  {
    id: 'premier',
    name: 'Premier Partner',
    icon: '⭐',
    tagline: 'Category exclusivity. Strategic placement. Real impact.',
    color: '#A8C4E0',
    featured: true,
    perks: [
      'Category exclusivity — no competing brands at this tier',
      'Dedicated floor-level activation space (up to 2,000 sq ft)',
      'Seasonal branded window displays (4 seasons/year)',
      'Feature placement on MOA.com and app (7M+ visits/year)',
      'Monthly email feature to 1.2M subscriber list',
      'Branded content in official MOA social channels',
      'On-site sampling and product demo rights',
      'Annual media value: $750K+ estimated',
    ],
  },
  {
    id: 'associate',
    name: 'Associate Partner',
    icon: '🤝',
    tagline: 'Align with America\'s most iconic retail brand.',
    color: '#B8A8D0',
    featured: false,
    perks: [
      'Co-branded partnership in event programming',
      'Digital screen placement (rotating network)',
      'Social media brand mentions (quarterly campaigns)',
      'Product placement in experiential events',
      'Logo featured in partner marketing materials',
      'Preferred vendor access for mall events',
    ],
  },
]

const reachData = [
  {
    channel: '📍',
    title: 'In-Mall Footfall',
    val: '40M+',
    desc: 'Annual physical visitors exposed to your brand activation, signage, and presence.',
  },
  {
    channel: '📱',
    title: 'MOA App & Website',
    val: '7M+',
    desc: 'Annual digital visits to mallofamerica.com and the MOA mobile app.',
  },
  {
    channel: '📧',
    title: 'Email Subscribers',
    val: '1.2M+',
    desc: 'Active opt-in subscribers receiving weekly MOA newsletters and brand features.',
  },
  {
    channel: '📲',
    title: 'Social Followers',
    val: '4M+',
    desc: 'Combined followers across Instagram, TikTok, Facebook, and YouTube.',
  },
  {
    channel: '📺',
    title: 'Digital Screens',
    val: '2,000+',
    desc: 'In-mall digital advertising screens reaching every corridor and entrance.',
  },
  {
    channel: '🎯',
    title: 'Target Demographics',
    val: '18–45',
    desc: 'Core visitor demographic — high-income, actively shopping, brand receptive.',
  },
]

const activations = [
  {
    icon: '🏎️',
    title: 'Automotive Reveal',
    desc: 'Full vehicle display in the North Garden or Rotunda. Dramatic reveal event with media coverage, test drive scheduling, and multi-week dwell activation.',
  },
  {
    icon: '🎮',
    title: 'Gaming Zone Takeover',
    desc: 'Multi-console gaming experiential pop-up with tournament structure, influencer integration, and social content production.',
  },
  {
    icon: '🧴',
    title: 'Beauty Brand Launch',
    desc: 'Branded beauty studio with live demonstrations, sampling, personalization stations, and influencer day partnerships.',
  },
  {
    icon: '👟',
    title: 'Sneaker & Streetwear Drop',
    desc: 'Limited edition drop activation with branded queue experience, exclusive MOA-only SKU, and social content wall.',
  },
]

export default function SponsorshipModule() {
  return (
    <div className="sponsorship-module">
      {/* Header */}
      <div className="module-header">
        <div className="module-header__badge">🤝 Sponsorship & Brand Partnerships</div>
        <h1 className="module-header__title">
          Your Brand. <span className="gold-gradient-text">America's Stage.</span>
        </h1>
        <p className="module-header__sub">
          Partner with the most visited destination in the country. Three partnership tiers, 
          40M+ consumers, and a platform built for brands that want to be seen, remembered, and chosen.
        </p>
      </div>

      {/* Stats */}
      <div className="module-stats-row">
        {[
          { val: '40M+', label: 'Annual Audience' },
          { val: '4M+', label: 'Social Followers' },
          { val: '2,000+', label: 'Digital Screens' },
          { val: '1.2M+', label: 'Email Subscribers' },
          { val: '3+', label: 'Tiers Available' },
        ].map(s => (
          <div className="module-stat glass-card" key={s.label}>
            <span className="module-stat__val gold-gradient-text">{s.val}</span>
            <span className="module-stat__label">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Partnership Tiers */}
      <div className="events-module__section">
        <h2 className="sponsorship-module__section-title">Partnership Tiers</h2>
        <div className="tier-grid">
          {tiers.map(tier => (
            <div
              key={tier.id}
              className={`tier-card ${tier.featured ? 'tier-card--featured' : ''}`}
              style={{ '--tier-color': tier.color }}
              id={`tier-card-${tier.id}`}
            >
              <div className="tier-card__icon">{tier.icon}</div>
              <div className="tier-card__name">{tier.name}</div>
              <div className="tier-card__tagline">{tier.tagline}</div>
              <ul className="tier-card__perks">
                {tier.perks.map(perk => (
                  <li key={perk}>
                    <span className="tier-perk-check">✓</span>
                    {perk}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Audience Reach */}
      <div className="events-module__section">
        <h2 className="sponsorship-module__section-title">Your Audience Reach</h2>
        <div className="reach-grid">
          {reachData.map((r, i) => (
            <div className="reach-card" key={r.title} id={`reach-card-${i+1}`}>
              <div className="reach-card__channel">{r.channel}</div>
              <div className="reach-card__title">{r.title}</div>
              <div className="reach-card__val">{r.val}</div>
              <div className="reach-card__desc">{r.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Activation examples */}
      <div className="events-module__section">
        <h2 className="sponsorship-module__section-title">Activation Examples</h2>
        <div className="activation-grid">
          {activations.map((act, i) => (
            <div className="activation-card" key={act.title} id={`activation-${i+1}`}>
              <div className="activation-card__icon">{act.icon}</div>
              <div className="activation-card__title">{act.title}</div>
              <div className="activation-card__desc">{act.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="module-cta-block">
        <div className="module-cta-block__text">
          <h2>Start a Sponsorship Conversation</h2>
          <p>
            Our partnerships team will work with you to design a bespoke package that delivers 
            measurable ROI and builds lasting brand affinity with our 40M+ annual visitors.
          </p>
        </div>
        <a
          href="mailto:partnerships@mallofamerica.com"
          className="btn-primary"
          id="sponsorship-cta"
        >
          Contact Partnerships →
        </a>
      </div>
    </div>
  )
}
