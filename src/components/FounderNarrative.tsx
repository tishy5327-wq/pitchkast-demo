import { motion } from 'framer-motion'

const narrativeSteps = [
  {
    id: 'origin',
    label: 'Origin',
    title: 'The Founder\'s Edge',
    content:
      'Every founder has a unique vantage point — a problem they\'ve lived, a conviction they\'ve earned, a future they\'re building. Most never articulate it clearly.',
  },
  {
    id: 'problem',
    label: 'The Problem',
    title: 'Invisible Authority',
    content:
      'Founders who should be recognized stay invisible. Their insights live in scattered posts, lost in feeds. Their credibility compounds in private conversations but never becomes a public asset.',
  },
  {
    id: 'belief',
    label: 'The Belief',
    title: 'Narrative as Leverage',
    content:
      'A coherent founder narrative doesn\'t just describe what you\'ve done — it shapes what comes next. It attracts the right investors, partners, and talent before you ask.',
  },
  {
    id: 'work',
    label: 'The Work',
    title: 'Positioning → Content → Destination',
    content:
      'PitchKast sharpens the positioning. Crafts the content system. Builds the LinkedIn presence. The digital experience completes the arc — a place where the full story lives, owned and unfiltered.',
  },
  {
    id: 'vision',
    label: 'The Vision',
    title: 'Founder Brand as Business Asset',
    content:
      'Not a vanity project. A strategic asset that reduces customer acquisition cost, shortens sales cycles, attracts premium talent, and creates optionality for whatever comes next.',
  },
]

export default function FounderNarrative() {
  return (
    <section id="narrative" className="section" aria-labelledby="narrative-title">
      <div className="container">
        <header className="section__header reveal">
          <span className="section__overline overline">Founder Narrative</span>
          <h2 id="narrative-title" className="section__title">
            The Story Structure Behind Every Strong Founder Brand
          </h2>
          <p className="section__description">
            A framework for turning scattered insights into a compounding narrative asset.
            Sample structure shown — actual client narratives are confidential.
          </p>
        </header>

        <div className="narrative__timeline" role="list" aria-label="Founder narrative steps">
          {narrativeSteps.map((step, index) => (
            <motion.article
              key={step.id}
              className="narrative__step"
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              role="listitem"
            >
              <div className="narrative__marker" aria-hidden="true">
                <span className="narrative__dot" />
                <span className="narrative__line" />
              </div>
              <div className="narrative__content">
                <div className="narrative__label overline">{step.label}</div>
                <h3 className="narrative__title">{step.title}</h3>
                <p className="narrative__description">{step.content}</p>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="narrative__cta card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="illustrative-badge">Illustrative Concept</div>
          <h3>Ready to Structure Your Narrative?</h3>
          <p>
            PitchKast helps founders discover, articulate, and deploy their strategic narrative
            across LinkedIn and beyond. The digital experience is the final layer — where the
            full story lives without compromise.
          </p>
          <a href="#contact" className="btn btn--primary" style={{ marginTop: 'var(--space-md)' }}>
            Discuss Your Narrative
          </a>
        </motion.div>
      </div>
    </section>
  )
}