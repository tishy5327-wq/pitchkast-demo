import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

interface InquiryModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function InquiryModal({ isOpen, onClose }: InquiryModalProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [goal, setGoal] = useState('Founder Flagship + 3D Experience')
  const [notes, setNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hello@pitchkast.com')
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API unavailable
    }
  }

  const mailtoHref = `mailto:hello@pitchkast.com?subject=${encodeURIComponent(
    `[PitchKast] ${goal} — ${name || 'Founder Inquiry'}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nCompany: ${company}\nEmail: ${email}\nFocus: ${goal}\n\n${notes}`
  )}`

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-modal-title"
        >
          <motion.div
            className="modal-panel"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-panel__header">
              <div>
                <span className="overline">PitchKast Studio</span>
                <h2 id="inquiry-modal-title" className="modal-panel__title">
                  Start Your Founder Build
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="modal-panel__close"
                aria-label="Close inquiry modal"
              >
                ×
              </button>
            </div>

            {submitted ? (
              <div className="modal-panel__success">
                <div className="modal-panel__badge">Brief Prepared</div>
                <h3>Thank you, {name || 'Founder'}.</h3>
                <p>
                  Your project brief is ready. Click below to send it directly via your
                  mail client, or connect with Soham Goel on LinkedIn.
                </p>
                <div className="modal-panel__actions">
                  <a href={mailtoHref} className="btn btn--primary">
                    Send via Email Client →
                  </a>
                  <a
                    href="https://www.linkedin.com/in/sohamgoelsg/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--secondary"
                  >
                    Message on LinkedIn
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="modal-panel__reset"
                >
                  Edit brief
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="modal-form">
                <div className="modal-form__row">
                  <label className="modal-field">
                    <span>Your Name</span>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Rivera"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </label>
                  <label className="modal-field">
                    <span>Work Email</span>
                    <input
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </label>
                </div>

                <div className="modal-form__row">
                  <label className="modal-field">
                    <span>Company &amp; Role</span>
                    <input
                      type="text"
                      placeholder="Founder & CEO at Acme AI"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                    />
                  </label>
                  <label className="modal-field">
                    <span>Engagement Focus</span>
                    <select value={goal} onChange={(e) => setGoal(e.target.value)}>
                      <option>Founder Flagship + 3D Experience</option>
                      <option>Founder Positioning &amp; LinkedIn Engine</option>
                      <option>Startup / Category Narrative Site</option>
                      <option>Investor-Facing Digital Destination</option>
                    </select>
                  </label>
                </div>

                <label className="modal-field">
                  <span>What are you building &amp; what&apos;s the milestone?</span>
                  <textarea
                    rows={3}
                    placeholder="Upcoming fundraise, category launch, or transitioning from LinkedIn authority to an owned flagship..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </label>

                <div className="modal-panel__footer">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="modal-copy-btn"
                  >
                    {copied ? 'Copied hello@pitchkast.com ✓' : 'Copy hello@pitchkast.com'}
                  </button>
                  <button type="submit" className="btn btn--primary">
                    Prepare Brief →
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
