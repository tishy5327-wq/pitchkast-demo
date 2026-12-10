import { motion } from 'framer-motion'

const opportunityPoints = [
  {
    number: '01',
    title: 'Visibility ≠ Ownership',
    description:
      'LinkedIn gives you reach, but the platform owns the audience. Algorithm changes, policy shifts, or account issues can erase years of work overnight.',
  },
  {
    number: '02',
    title: 'Depth Beats Breadth',
    description:
      'A feed shows fragments. A destination tells the full story — origin, philosophy, proof, and vision — without character limits or competing noise.',
  },
  {
    number: '03',
    title: 'Trust Requires Dimension',
    description:
      'Founders who invest in a crafted digital presence signal seriousness. It differentiates operators from commentators and attracts aligned opportunities.',
  },
  {
    number: '04',
    title: 'Not Every Founder Needs 3D',
    description:
      'This is not a template pitch. The right experience depends on the goal: investor credibility, talent attraction, partnership signaling, or category creation.',
  },
]

export default function Opportunity() {
  return (
    <section id="opportunity" className="section" aria-labelledby="opportunity-title">
      <div className="container">
        <header className="section__header reveal">
          <span className="section__overline overline">The Opportunity</span>
          <h2 id="opportunity-title" className="section__title">
            Why Founder Brands Need a Destination, Not Just a Feed
          </h2>
          <p className="section__description">
            PitchKast builds positioning and content that earns attention on LinkedIn.
            This concept explores what happens next — when that attention arrives somewhere
            designed to convert, not just consume.
          </p>
        </header>

        <div className="grid grid--2 grid--4@lg">
          {opportunityPoints.map((point, index) => (
            <motion.article
              key={point.number}
              className="card opportunity__card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <div className="opportunity__number">{point.number}</div>
              <h3 className="opportunity__title">{point.title}</h3>
              <p className="opportunity__description">{point.description}</p>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="opportunity__note"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="illustrative-badge">Illustrative Concept</div>
          <p>
            This section demonstrates the strategic narrative a collaboration could communicate.
            Specific claims about PitchKast's current services should be verified on{' '}
            <a href="https://pitchkast.com" target="_blank" rel="noopener noreferrer">
              pitchkast.com
            </a>
            .
          </p>
        </motion.div>
      </div>
    </section>
  )
}