import { useEffect, useState } from 'react'
import ScrollShowcase3D from './components/ScrollShowcase3D'
import Opportunity from './components/Opportunity'
import FounderNarrative from './components/FounderNarrative'
import PositioningServices from './components/PositioningServices'
import Proof from './components/Proof'
import ExperienceFormats from './components/ExperienceFormats'
import CollaborationModel from './components/CollaborationModel'
import FinalCTA from './components/FinalCTA'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import InquiryModal from './components/InquiryModal'
import './App.css'

function App() {
  const [reduceMotion, setReduceMotion] = useState(false)
  const [inquiryOpen, setInquiryOpen] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduceMotion(mediaQuery.matches)
    const handler = (e: MediaQueryListEvent) => setReduceMotion(e.matches)
    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [])

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Navigation onOpenInquiry={() => setInquiryOpen(true)} />
      <main id="main">
        <ScrollShowcase3D
          reduceMotion={reduceMotion}
          onOpenInquiry={() => setInquiryOpen(true)}
        />
        <Opportunity />
        <FounderNarrative />
        <PositioningServices />
        <Proof />
        <ExperienceFormats />
        <CollaborationModel />
        <FinalCTA onOpenInquiry={() => setInquiryOpen(true)} />
      </main>
      <Footer />
      <InquiryModal isOpen={inquiryOpen} onClose={() => setInquiryOpen(false)} />
      <div className="site-watermark" aria-hidden="true">
        <span className="site-watermark__dot" />
        <span>Developed by Shah Tishy</span>
      </div>
    </>
  )
}

export default App
