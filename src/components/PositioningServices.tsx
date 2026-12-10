import { motion } from 'framer-motion'

const servicePillars = [
  {
    icon: 'target',
    title: 'Strategic Positioning',
    description:
      'Define the founder\'s unique vantage point, category frame, and differentiation. The foundation for all content and experience decisions.',
    deliverables: ['Category definition', 'Differentiation map', 'Messaging architecture', 'Audience prioritization'],
  },
  {
    icon: 'pen-tool',
    title: 'Content System & LinkedIn',
    description:
      'Translate positioning into a sustainable content engine. Thought leadership, proof stories, and narrative arcs — published consistently.',
    deliverables: ['Content pillars', 'Posting calendar', 'Ghostwriting', 'Engagement strategy'],
  },
  {
    icon: 'layout',
    title: 'Digital Experience',
    description:
      'A custom website that owns the full narrative. Not a template — a crafted destination where positioning, proof, and CTAs converge.',
    deliverables: ['Information architecture', 'Custom design', '3D/interactive elements', 'CMS implementation'],
  },
  {
    icon: 'trending-up',
    title: 'Growth Execution',
    description:
      'Convert attention into outcomes. Inbound pipelines, partnership conversations, speaking invites, investor interest, talent applications.',
    deliverables: ['Lead tracking', 'Outreach playbooks', 'PR coordination', 'Speaking pipeline'],
  },
]

const iconComponents: Record<string, React.ReactNode> = {
  target: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  ),
  'pen-tool': (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M12 19l7-7 3 3-7 7-3-3z" />
      <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
      <path d="M2 2l7.586 7.586" />
      <circle cx="11" cy="11" r="2" />
    </svg>
  ),
  layout: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  ),
  'trending-up': (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  ),
}

export default function PositioningServices() {
  return (
    <section id="positioning" className="section" aria-labelledby="positioning-title">
      <div className="container">
        <header className="section__header reveal">
          <span className="section__overline overline">Positioning & Services</span>
          <h2 id="positioning-title" className="section__title">
            How Strategy, Content & Experience Work Together
          </h2>
          <p className="section__description">
            The digital experience doesn't replace PitchKast's work — it completes it.
            Each layer amplifies the next in a compounding system.
          </p>
        </header>

        <div className="grid grid--2 grid--4@lg">
          {servicePillars.map((pillar, index) => (
            <motion.article
              key={pillar.title}
              className="card service__card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <div className="service__icon" aria-hidden="true">
                {iconComponents[pillar.icon]}
              </div>
              <h3 className="service__title">{pillar.title}</h3>
              <p className="service__description">{pillar.description}</p>
              <ul className="service__deliverables" role="list">
                {pillar.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {index === 2 && (
                <div className="service__badge illustrative-badge" style={{ marginTop: 'var(--space-md)', alignSelf: 'flex-start' }}>
                  Proposed Collaboration
                </div>
              )}
            </motion.article>
          ))}
        </div>

        <motion.div
          className="positioning__flow"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="positioning__flow-steps flex flex--center">
            <div className="flow-step">
              <strong>Positioning</strong>
              <span>Foundation</span>
            </div>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
            <div className="flow-step">
              <strong>Content System</strong>
              <span>Amplification</span>
            </div>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
            <div className="flow-step">
              <strong>LinkedIn Presence</strong>
              <span>Distribution</span>
            </div>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
            <div className="flow-step flow-step--highlight">
              <strong>Digital Experience</strong>
              <span>Conversion</span>
            </div>
          </div>
          <p className="positioning__flow-note">
            <span className="illustrative-badge">Illustrative Concept</span>
            Digital experience layer proposed as a specialist collaboration with Tishy.
            Not a current PitchKast service unless verified on pitchkast.com.
          </p>
        </motion.div>
      </div>
    </section>
  )
}