const metrics = [
  {
    value: '90+',
    label: 'Founder & Brand Projects',
    description:
      'Strategic positioning, executive content engines, and high-conviction digital narratives delivered across B2B, AI, and venture-backed startups.',
  },
  {
    value: '10M+',
    label: 'Organic Impressions',
    description:
      'Compounding LinkedIn authority built through sharp point-of-view writing, category framing, and founder-led distribution.',
  },
  {
    value: '100+',
    label: 'Qualified Inbound Leads',
    description:
      'High-intent investor, enterprise buyer, and partnership conversations driven directly from founder presence.',
  },
  {
    value: '3D + Web',
    label: 'Owned Flagships',
    description:
      'Interactive, scroll-driven digital destinations engineered to convert transient social attention into permanent category authority.',
  },
]

export default function Proof() {
  return (
    <section id="proof" className="section" aria-labelledby="proof-title">
      <div className="container">
        <header className="section__header">
          <span className="section__overline overline">Track Record</span>
          <h2 id="proof-title" className="section__title">
            Signal That Compounds
          </h2>
          <p className="section__description">
            Led by Soham Goel, PitchKast pairs sharp founder positioning with bespoke
            digital craft—turning attention into measurable pipeline and category trust.
          </p>
        </header>

        <div className="grid grid--2 grid--4@lg">
          {metrics.map((item) => (
            <div key={item.label} className="card proof__card">
              <div className="proof__metric">{item.value}</div>
              <h3 className="proof__title">{item.label}</h3>
              <p className="proof__description">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
