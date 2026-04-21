# Mall of America — Interactive Sales Deck

> A fully interactive, browser-based sales deck for Mall of America built as a screening assignment for Liat.ai.

**Live URL**: *(deploy to Vercel and add link here)*  
**Contact**: medi@liat.ai

---

## 🎯 Project Overview

This is a high-end, pitch-deck style interactive sales experience for **Mall of America** — the #1 most visited destination in the United States with 40M+ annual visitors.

**Primary Audience**: Prospective retail tenants, corporate sponsors, and event promoters  
**Primary Goal**: Drive leasing inquiries, sponsorship conversations, and event bookings

---

## ✨ Features

### 6 Full Interactive Slides
| Slide | Content |
|---|---|
| 1 — Cinematic Opener | Full-viewport hero, animated headline & stats, scrolling ticker |
| 2 — Why MOA | Animated stat counters, demographics grid, comparison callout, location map |
| 3 — Retail & Leasing | Category grid, leasing opportunity cards with specs, CTA to leasing module |
| 4 — Dining & Lifestyle | Split layout, dwell-time visualization, cuisine categories |
| 5 — Attractions | Tabbed interface — Nickelodeon Universe / SEA LIFE / Entertainment |
| 6 — Events & Platform | CTA cards, venue grid, contact form |

### 3 Sub-Module Drawers (Phase 2)
| Module | Content |
|---|---|
| 📅 Events Module | Venue explorer with full AV/capacity specs, event categories, booking CTA |
| 🤝 Sponsorship Module | 3 partnership tiers (Title/Premier/Associate), audience reach data, activation examples |
| 🏪 Leasing Module | 5 category tabs (Luxury/Flagship/Mid-Tier/F&B/Pop-Up) with tailored pitches & specs |

### Technical Highlights
- **Scroll-tracked navigation** — `IntersectionObserver` keeps the nav and side progress dots in sync
- **Animated stat counters** — `requestAnimationFrame`-based counting with eased animation
- **Scroll-triggered reveals** — every section fades/slides in on viewport entry via Framer Motion
- **Full-screen slide-out drawer** — sub-modules open as spring-animated overlay panels
- **Glassmorphism nav** — frosted glass effect with blur, transparent until scrolled
- **Responsive** — mobile hamburger menu, fluid grid breakpoints, no horizontal scroll
- **Ad-blocker resilience** — Graceful fallback to static assets if 3rd-party video CDNs are blocked by plugins (e.g. uBlock Origin)
- **Fluid Layout Consistency** — Cross-slide grid synchronization ensures uniform card heights and alignment regardless of content length
- **A11y** — semantic HTML, ARIA roles, keyboard nav, focus-visible outlines, ESC to close drawers

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite 8 |
| Styling | Vanilla CSS with CSS custom properties |
| Animations | Framer Motion 12 |
| Routing | Scroll-based (no page router needed) |
| Fonts | Google Fonts — Outfit (display) + Inter (body) |
| Images | AI-generated via Antigravity (Google DeepMind) |
| Deployment | Vercel |

---

## 🎨 Design Decisions

- **No Tailwind** — Vanilla CSS chosen for full design freedom and zero framework overhead
- **Color System** — Deep black `#080810` + cream `#F8F4EE` + gold `#C9A84C` — premium without being gaudy
- **Typography** — `Outfit` for display headings (bold, modern, high-legibility at large sizes), `Inter` for body text
- **Navigation pattern** — Scroll-based single-page with `IntersectionObserver` tracking (no route changes = no blank loading screens between slides)
- **Sub-modules as drawers** — Full-screen slide-out panels keep context (the main deck remains visible behind the backdrop) and feel premium vs. page navigation
- **Ad-Blocker Proofing** — Hero video background features a state-driven fallback to a high-quality static image if external video sources are blocked, ensuring a perfect "first fold" experience for all users
- **Uniform Grid System** — Custom flex-column stretch logic ensures that interactive cards remain the same height within their rows, maintaining a polished, high-end editorial feel
- **AI-generated images** — Custom images created specifically for this project using AI image generation, tailored to MOA's aesthetic

---

## 🚀 Setup & Running Locally

### Prerequisites
- Node.js 18+
- npm 9+

### Install & Run
```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production
```bash
npm run build
```

Output goes to `dist/` — ready to deploy to Vercel, Netlify, or any static host.

---

## 📁 Project Structure

```
src/
├── assets/              # AI-generated images (hero, retail, dining, events, aquarium, nickelodeon)
├── components/
│   ├── Nav.jsx          # Glassmorphism sticky nav + side progress dots
│   ├── Drawer.jsx       # Full-screen slide-up modal for sub-modules
│   ├── StatCounter.jsx  # RAF-based animated number counter
│   └── AnimateIn.jsx    # Scroll-triggered reveal wrapper (Framer Motion)
├── slides/
│   ├── Slide1.jsx/css   # Cinematic opener
│   ├── Slide2.jsx/css   # Why MOA — data & demographics
│   ├── Slide3.jsx/css   # Retail & Leasing
│   ├── Slide4.jsx/css   # Dining & Lifestyle
│   ├── Slide5.jsx/css   # Attractions & Entertainment
│   └── Slide6.jsx/css   # Events & Platform + Contact Form
├── modules/
│   ├── EventsModule.jsx        # Events sub-module (venue explorer)
│   ├── SponsorshipModule.jsx   # Sponsorship tiers & reach data
│   └── LeasingModule.jsx       # Leasing categories with tailored pitches
├── App.jsx              # Root — drawer state, scroll observer, navigation
├── App.css              # Shell styles
└── index.css            # Global design system (tokens, typography, utilities)
```

---

## 🤖 AI Tools Used

- **Antigravity (Google DeepMind)** 
- **AI Image Generation** — All 6 imagery assets (MOA interior, retail, dining, attractions, aquarium, events) generated using AI image generation, no stock photography

---

## 📬 Submission

Built for: **Liat.ai Screening Assignment**  
Submit to: **medi@liat.ai** with live URL + GitHub repo link

---

*Mall of America® is a registered trademark of Triple Five Group. This sales deck was created as a design/engineering demonstration.*
