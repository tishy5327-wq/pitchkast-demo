interface FinalCTAProps {
  onOpenInquiry: () => void
}

export default function FinalCTA({ onOpenInquiry }: FinalCTAProps) {
  return (
    <section id="contact" className="section section--compact final-cta">
      <div className="container">
        <div className="final-cta__content">
          <span className="section__overline overline">Begin Your Build</span>
          <h2 className="final-cta__title">
            Turn Your Founder Thesis Into an Unforgettable Destination.
          </h2>
          <p className="final-cta__description">
            Whether you are preparing for a fundraise, launching a new category, or
            transforming LinkedIn authority into an owned 3D flagship—let&apos;s build
            something permanent.
          </p>
        </div>

        <div className="final-cta__actions">
          <button
            type="button"
            onClick={onOpenInquiry}
            className="btn btn--primary btn--large"
          >
            Start Your Build <span aria-hidden="true">→</span>
          </button>
          <a
            href="https://www.linkedin.com/in/sohamgoelsg/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--secondary btn--large"
          >
            Connect with Soham on LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}
