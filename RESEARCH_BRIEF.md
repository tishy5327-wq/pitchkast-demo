# PitchKast × Tishy — Research Brief & Website Prototype

## Executive Summary
This prototype demonstrates a collaboration concept between PitchKast (founder branding/positioning/LinkedIn strategy) and Tishy (custom immersive web experiences). The website translates founder positioning into a coherent digital destination — owned, immersive, and unmistakably the founder's.

**Verified public facts** (from pitchkast.com):
- 90+ projects completed for clients
- 10M+ impressions generated for clients on LinkedIn  
- 100+ qualified leads generated for clients

**Design hypothesis**: A carefully designed website can turn positioning, founder story, proof, and calls to action into a coherent digital destination for selected clients.

---

## Business Model & Audience

| Aspect | Details |
|--------|---------|
| **Core Offer** | Founder branding, positioning, LinkedIn strategy, go-to-market, growth execution |
| **Primary Audience** | Founders and startup leaders investing in personal branding, positioning, credibility, and inbound opportunities |
| **Secondary Audience** | Agencies and brand consultants looking for a specialist digital-experience partner |
| **Key Metrics (verified)** | 90+ projects, 10M+ impressions, 100+ qualified leads |
| **Brand Voice** | Editorial, modern, premium, confident, restrained, high-contrast, sophisticated typography |

---

## Website Architecture (8 Sections)

### 1. Hero
- Headline: "Founder Identity, Beyond the Feed"
- Primary CTA: "Explore the Experience"
- Secondary CTA: "Discuss a Collaboration"
- 3D visual metaphor: sculptural identity object orbiting story fragments
- Partner badges: PitchKast × Tishy collaboration model

### 2. The Opportunity
- Four strategic points: Visibility ≠ Ownership, Depth Beats Breadth, Trust Requires Dimension, Not Every Founder Needs 3D
- Clearly separates feed-based reach from owned digital destination

### 3. Founder Narrative
- Five-step structure (illustrative concept, sample framework):
  1. Origin — The founder's unique vantage point
  2. The Problem — Invisible authority, insights lost in feeds
  3. The Belief — Narrative as leverage for future opportunities
  4. The Work — Positioning → Content → Destination
  5. The Vision — Founder brand as business asset (reduces CAC, shortens sales cycles, attracts talent)
- Explicitly labeled "Illustrative Concept" — actual client narratives are confidential

### 4. Positioning & Services
- Four service pillars:
  1. Strategic Positioning (category definition, differentiation map)
  2. Content System & LinkedIn (content pillars, posting calendar, ghostwriting)
  3. Digital Experience (custom website, 3D/interactive elements, CMS)
  4. Growth Execution (lead tracking, outreach playbooks, PR coordination)
- Flow diagram: Positioning → Content System → LinkedIn Presence → Digital Experience (Conversion)

### 5. Proof & Case Studies
- **Three verified public metrics** (90+ projects, 10M+ impressions, 100+ leads) — all sourced from pitchkast.com
- **One illustrative case-study layout** — clearly labeled, actual client data confidential
- No fabricated testimonials, logos, or results
- Note: Clients wishing to feature case studies should verify ownership and share

### 6. Experience Formats
- Three archetypes clients might build:
  1. Founder Profile — personal brand site
  2. Startup Story — product launch page for investors/customers
  3. Investor-Facing Narrative — portfolio site for LP engagement
- Emphasis: right format depends on the client's goal

### 7. Collaboration Model (Proposed — not agreed)
- **PitchKast leads**: Brand strategy, positioning, content architecture, LinkedIn growth playbook, audience development, go-to-market framing
- **Tishy / Independent Web leads**: Custom immersive web experience, design system, frontend implementation, performance optimization, Three.js visual integration
- **Explicitly framed as discussion model** — no partnership implied or agreed

### 8. Final CTA
- Mailto: `hello@pitchkast.com?subject=Collaboration Inquiry&body=Hi Soham, I'd like to explore a collaboration...`
- LinkedIn: `linkedin.com/in/sohamgoelsg/`
- Note: No backend configured — mailto is a placeholder; production should use functional form

---

## Design & Engineering Decisions

### Visual Direction
- **Editorial, modern, premium, confident, restrained**
- High-contrast typography, generous spacing, art-directed imagery
- Subtle motion, no generic AI gradients, no noisy neon, no excessive glass cards
- Avoid template-like layouts

### 3D Strategy
- **Interactive Three.js scene** using `@react-three/fiber` and `@react-three/drei`
- **CSS/SVG fallback** for mobile, reduced-motion, or when 3D unavailable
- 3D used only where it strengthens the narrative (identity object, orbiting story fragments)
- Lazy-loaded scenes with static fallback

### Technical Stack
- **React + Vite + TypeScript**
- **Framer Motion** for all transitions and animations
- **Tailwind-free custom CSS** with CSS variables for theming
- **Responsive layouts** mobile-first (1200px max, 640px stack to single column)
- **Accessibility**: skip links, focus-visible states, keyboard navigation, ARIA labels, semantic HTML
- **Reduced-motion support**: `prefers-reduced-motion` media query respected throughout
- **No API keys in browser code**

### Quality Bar
- First viewport must be excellent
- Specific to PitchKast business — no generic filler copy
- Clarity, credibility, visual craft, performance, persuasive narrative
- Feels like a boutique digital studio built it

---

## Files Created (20 total)

| File | Purpose |
|------|---------|
| `package.json` | Dependencies: react, framer-motion, three, @react-three/fiber, @react-three/drei |
| `tsconfig.json` | TypeScript configuration |
| `vite.config.ts` | Vite dev server config |
| `src/index.css` | Complete theming, typography, responsive grid, reduced-motion defaults |
| `src/main.tsx` | React root render |
| `src/App.tsx` | Main app with reduced-motion state |
| `src/App.css` | Additional app-level styles |
| `src/components/Navigation.tsx` | Mobile-friendly nav with skip link |
| `src/components/Hero.tsx` | Hero section with 3D scene + CTAs |
| `src/components/3d/IdentityObject.tsx` | Interactive Three.js point cloud + orbit rings + core |
| `src/components/Opportunity.tsx` | Four strategic points about feed vs. destination |
| `src/components/FounderNarrative.tsx` | Five-step narrative framework |
| `src/components/PositioningServices.tsx` | Four service pillars + flow diagram |
| `src/components/Proof.tsx` | Verified metrics + illustrative placeholder |
| `src/components/ExperienceFormats.tsx` | Three format archetypes |
| `src/components/CollaborationModel.tsx` | Proposed PitchKast + Tishy model |
| `src/components/FinalCTA.tsx` | Meeting-close CTA with mailto + LinkedIn |
| `src/components/Footer.tsx` | Footer with illustrative disclaimer |
| `src/components/Hero__3dFallback.tsx` | CSS fallback when 3D unavailable |

---

## Five Questions for Soham (PitchKast Founder)

1. **Verified metrics**: The profile states 90+ projects, 10M+ impressions, and 100+ qualified leads. Can these be confirmed on the current public website, and are there specific case studies or client stories that could be featured with permission?

2. **Collaboration model**: The proposed model has PitchKast leading brand strategy/positioning/content and Tishy leading custom web experience. Is this something PitchKast would want to discuss with selected clients, or would the service offering look different?

3. **3D immersion**: For which types of founder clients does a 3D/immersive website make sense vs. which types would a simpler, content-focused site be more appropriate? Are there industries or founder personalities where 3D would feel forced rather than fitting?

4. **Contact flow**: The prototype uses a mailto link as a placeholder. What's the preferred way to handle initial inquiries — a simple form, direct email, LinkedIn DM, or a Cal.com-style scheduler?

5. **Proof sharing**: The website clearly labels all case-study data as "illustrative concept." Would PitchKast be open to featuring verified client metrics and (with permission) anonymized case-study summaries in a future version?

---

## How to Run Locally

```bash
# 1. Navigate to the project folder
cd /path/to/pitchkast-demo

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open http://localhost:3000 in your browser

# 5. To build for production:
npm run build
```

---

## Deployment Notes

The site can be deployed to any static hosting (Vercel, Netlify, Cloudflare Pages). Since this is a prototype with no backend, deployment is straightforward — just publish the `dist` folder. The mailto CTA will work as-is; for production, replace with a functional contact form or integrate with an existing CRM/email backend.

---

*This website is a collaboration concept demonstrating how founder branding, positioning, and custom immersive web experiences can work together. It is not an official PitchKast website, product, or service offering. All verified facts sourced from pitchkast.com. Illustrative concepts are clearly labeled.*