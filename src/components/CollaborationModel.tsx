import { motion } from 'framer-motion'

export default function CollaborationModel() {
  return (
    <section id="collaboration" className="section" aria-labelledby="collab-title">
      <div className="container">
        <header className="section__header reveal">
          <span className="section__overline overline">Collaboration Model</span>
          <h2 id="collab-title" className="section__title">
            A Proposed Model for Discussion
          </h2>
          <p className="section__description">
            This structure reflects a proposed partnership model and is not an agreed
            or official PitchKast offering. Terms would be defined through direct
            collaboration between the founder and the respective specialists.
          </p>
        </header>

        <div className="grid grid--2 grid--4@lg">
          <div className="card collab__card" style={{ order: 2 }}>
            <div className="collab__role">
              <span className="collab__role-icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="1.5" aria-hidden="true">
                  <path d="M2 3h20v2H2V3zm0 6h20v2H2V9zm0 6h20v2H2V15z" />
                </svg>
              </span>
              <div>
                <strong className="collab__role-title">PitchKast Leads</strong>
                <p className="collab__role-description">
                  Brand strategy, positioning, content architecture, LinkedIn growth playbook,
                  audience development, go-to-market framing
                </p>
              </div>
            </div>
          </div>
          <div className="collab__divider" aria-hidden="true" />
          <div className="card collab__card" style={{ order: 3 }}>
            <div className="collab__role">
              <span className="collab__role-icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="1.5" aria-hidden="true">
                  <path d="M2 3h20v2H2V3zm0 6h20v2H2V9zm0 6h20v2H2V15z" />
                </svg>
              </span>
              <div>
                <strong className="collab__role-title">Tishy / Independent Web</strong>
                <p className="collab__role-description">
                  Custom immersive web experience, design system, frontend implementation,
                  performance optimization, Three.js visual integration
                </p>
              </div>
            </div>
          </div>
        </div>

        <motion.div
          className="collab__summary"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 style={{ marginBottom: 'var(--space-md)' }}>Proposed Model Summary</h3>
          <ul style={{ marginBottom: 'var(--space-md)' }}>
            <li>
              <strong>PitchKast:</strong> Brand strategy, positioning, content, LinkedIn
            </li>
            <li>
              <strong>Tishy / Web Specialist:</strong> Custom digital experience
            </li>
            <li>
              <strong>Together:</strong> A coherent founder journey from positioning to
              owned destination — the brand story lives where it can convert
            </li>
          </ul>
          <div className="illustrative-badge" style={{ marginTop: 'var(--space-md)' }}>
            Illustrative Concept
          </div>
          <p>
            <em>This model is presented for discussion purposes only. No partnership
            is implied or agreed.</em>
          </p>
        </motion.div>
      </div>
    </section>
  )
}