import { motion } from 'framer-motion'

export default function ExperienceFormats() {
  const formats = [
    {
      title: 'Founder Profile',
      subtitle: 'Personal brand site',
      description:
        'A single-page destination translating the founder\'s positioning and story into a polished digital experience.',
      cta: 'See format',
    },
    {
      title: 'Startup Story',
      subtitle: 'Product launch page',
      description:
        'A narrative-driven page that frames the problem, solution, and vision — designed for investor and customer audiences.',
      cta: 'See format',
    },
    {
      title: 'Investor-Facing Narrative',
      subtitle: 'Portfolio site',
      description:
        'A curated experience for LP engagement, combining deal flow updates, partner insights, and firm philosophy.',
      cta: 'See format',
    },
  ]

  return (
    <section id="formats" className="section" aria-labelledby="formats-title">
      <div className="container">
        <header className="section__header reveal">
          <span className="section__overline overline">Experience Formats</span>
          <h2 id="formats-title" className="section__title">
            The Right Format Depends on the Goal
          </h2>
          <p className="section__description">
            Each client\'s objectives shape the format. Below are three archetypes
            that PitchKast might build with a specialist collaborator.
          </p>
        </header>

        <div className="grid grid--2 grid--4@lg">
          {formats.map((fmt, index) => (
            <motion.div
              key={fmt.title}
              className="card format__card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <h3 className="format__title">{fmt.title}</h3>
              <p className="format__subtitle">{fmt.subtitle}</p>
              <p className="format__description">{fmt.description}</p>
              <a href="#" className="btn btn--ghost btn--small format__cta">{fmt.cta}</a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}