import { useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion, useScroll, useSpring } from 'framer-motion'
import IdentityObject from './3d/IdentityObject'

interface ScrollShowcase3DProps {
  reduceMotion: boolean
  onOpenInquiry: () => void
}

interface Chapter {
  id: string
  index: string
  label: string
  range: [number, number]
}

const CHAPTERS: Chapter[] = [
  { id: 'monolith', index: '01', label: 'The Monolith', range: [0, 0.25] },
  { id: 'conviction', index: '02', label: 'Origin & Conviction', range: [0.25, 0.52] },
  { id: 'architecture', index: '03', label: 'Narrative Architecture', range: [0.52, 0.78] },
  { id: 'authority', index: '04', label: 'Asymmetric Authority', range: [0.78, 1.01] },
]

export default function ScrollShowcase3D({ reduceMotion, onOpenInquiry }: ScrollShowcase3DProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const scrollProgressRef = useRef(0)
  const [activeChapter, setActiveChapter] = useState(0)
  const [progressPct, setProgressPct] = useState(0)
  const [mounted, setMounted] = useState(false)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.0005,
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const unsubscribe = smoothProgress.on('change', (v) => {
      scrollProgressRef.current = v
      setProgressPct(Math.round(v * 100))
      const idx = CHAPTERS.findIndex((c) => v >= c.range[0] && v < c.range[1])
      if (idx !== -1) {
        setActiveChapter(idx)
      } else if (v >= 0.99) {
        setActiveChapter(CHAPTERS.length - 1)
      }
    })
    return () => unsubscribe()
  }, [smoothProgress])

  const jumpToChapter = (index: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const containerTop = window.scrollY + rect.top
    const scrollableHeight = containerRef.current.offsetHeight - window.innerHeight
    const targetProgress = index === 0 ? 0 : CHAPTERS[index].range[0] + 0.06
    window.scrollTo({
      top: containerTop + scrollableHeight * targetProgress,
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <section
      ref={containerRef}
      id="showcase"
      className="scrolly-hero"
      aria-label="Interactive 3D Founder Identity Showcase"
    >
      <div className="scrolly-hero__sticky">
        {/* Ambient radial studio lighting */}
        <div className="scrolly-hero__ambient" aria-hidden="true" />

        {/* Full-bleed WebGL 3D Stage */}
        <div className="scrolly-hero__canvas" aria-hidden="true">
          {mounted ? (
            <Canvas
              camera={{ position: [2.1, 0.3, 10.8], fov: 40 }}
              dpr={[1, 2]}
              gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
              style={{ width: '100%', height: '100%' }}
            >
              <IdentityObject scrollProgressRef={scrollProgressRef} reduceMotion={reduceMotion} />
            </Canvas>
          ) : (
            <div className="hero__3d-fallback">
              <div className="fallback-shape" />
              <div className="fallback-shape fallback-shape--2" />
            </div>
          )}
        </div>

        {/* Synchronized Editorial HUD Overlays */}
        <div className="scrolly-hero__hud container">
          {/* Chapter 01 — Initial Hero */}
          <motion.div
            className={`scrolly-beat scrolly-beat--hero ${activeChapter === 0 ? 'is-active' : ''}`}
            initial={false}
            animate={{
              opacity: activeChapter === 0 ? 1 : 0,
              y: activeChapter === 0 ? 0 : -24,
              pointerEvents: activeChapter === 0 ? 'auto' : 'none',
            }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="hero__kicker">
              PITCHKAST &nbsp;•&nbsp; FOUNDER IDENTITY ARCHITECTURE
            </p>
            <h1 className="hero__headline">
              The social feed is transient. Your identity should be permanent.
            </h1>
            <p className="hero__description">
              We translate founder conviction, LinkedIn authority, and category thesis into
              bespoke, scroll-driven digital destinations. Built for startup leaders who have
              outgrown the limitations of a timeline.
            </p>
            <div className="hero__cta-container">
              <button
                type="button"
                onClick={onOpenInquiry}
                className="btn btn--primary btn--large"
              >
                Start Your Build <span aria-hidden="true">→</span>
              </button>
              <button
                type="button"
                onClick={() => jumpToChapter(1)}
                className="btn btn--secondary btn--large"
              >
                Scroll to Deconstruct <span aria-hidden="true">↓</span>
              </button>
            </div>
            <div className="hero__statistics" aria-label="PitchKast verified metrics">
              <span>90+ Founder Brands</span>
              <span className="hero__stat-dot">•</span>
              <span>10M+ Impressions</span>
              <span className="hero__stat-dot">•</span>
              <span>100+ Qualified Inbound Leads</span>
            </div>
          </motion.div>

          {/* Chapter 02 — Origin & Conviction (Right side) */}
          <motion.div
            className={`scrolly-beat scrolly-beat--card scrolly-beat--right ${activeChapter === 1 ? 'is-active' : ''}`}
            initial={false}
            animate={{
              opacity: activeChapter === 1 ? 1 : 0,
              y: activeChapter === 1 ? 0 : 28,
              pointerEvents: activeChapter === 1 ? 'auto' : 'none',
            }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="scrolly-beat__eyebrow">01 / ORIGIN &amp; CONVICTION</span>
            <h2 className="scrolly-beat__title">
              Most founders rent their reputation on an algorithm.
            </h2>
            <p className="scrolly-beat__copy">
              A LinkedIn post peaks in 48 hours. When investors, enterprise buyers, or
              executive hires search your name, they deserve an owned flagship—not a
              chronological feed.
            </p>
            <div className="scrolly-beat__meta">
              <span>CONVICTION CORE</span>
              <span>OWNED DESTINATION</span>
            </div>
          </motion.div>

          {/* Chapter 03 — Narrative Architecture (Left side) */}
          <motion.div
            className={`scrolly-beat scrolly-beat--card scrolly-beat--left ${activeChapter === 2 ? 'is-active' : ''}`}
            initial={false}
            animate={{
              opacity: activeChapter === 2 ? 1 : 0,
              y: activeChapter === 2 ? 0 : 28,
              pointerEvents: activeChapter === 2 ? 'auto' : 'none',
            }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="scrolly-beat__eyebrow">02 / NARRATIVE ARCHITECTURE</span>
            <h2 className="scrolly-beat__title">
              Strategy, positioning, and 3D craft—engineered as one.
            </h2>
            <p className="scrolly-beat__copy">
              We distill your founder story into five unmistakable beats—Origin, Problem,
              Belief, Work, and Vision—and choreograph them into an interactive spatial
              experience.
            </p>
            <div className="scrolly-beat__meta">
              <span>5-BEAT FRAMEWORK</span>
              <span>SPATIAL STORYTELLING</span>
            </div>
          </motion.div>

          {/* Chapter 04 — Asymmetric Authority (Right side) */}
          <motion.div
            className={`scrolly-beat scrolly-beat--card scrolly-beat--right ${activeChapter === 3 ? 'is-active' : ''}`}
            initial={false}
            animate={{
              opacity: activeChapter === 3 ? 1 : 0,
              y: activeChapter === 3 ? 0 : 28,
              pointerEvents: activeChapter === 3 ? 'auto' : 'none',
            }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="scrolly-beat__eyebrow">03 / ASYMMETRIC AUTHORITY</span>
            <h2 className="scrolly-beat__title">
              Built to convert high-stakes attention.
            </h2>
            <p className="scrolly-beat__copy">
              Every detail signals category leadership before a single call is booked—turning
              warm LinkedIn traffic into investor conviction and inbound deal flow.
            </p>
            <div className="scrolly-beat__stats">
              <div>
                <strong>90+</strong>
                <span>Projects</span>
              </div>
              <div>
                <strong>10M+</strong>
                <span>Impressions</span>
              </div>
              <div>
                <strong>100+</strong>
                <span>Inbound Leads</span>
              </div>
            </div>
            <a href="#opportunity" className="btn btn--primary">
              Explore the Full System <span aria-hidden="true">↓</span>
            </a>
          </motion.div>
        </div>

        {/* Interactive Chapter Progress Rail */}
        <aside className="scrolly-rail" aria-label="Showcase chapters">
          {CHAPTERS.map((ch, idx) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => jumpToChapter(idx)}
              className={`scrolly-rail__item ${activeChapter === idx ? 'is-active' : ''}`}
              aria-label={`Jump to ${ch.label}`}
              aria-current={activeChapter === idx ? 'step' : undefined}
            >
              <span className="scrolly-rail__num">{ch.index}</span>
              <span className="scrolly-rail__dot" />
              <span className="scrolly-rail__label">{ch.label}</span>
            </button>
          ))}
        </aside>

        {/* Bottom Scroll Telemetry Bar */}
        <div className="scrolly-telemetry" aria-hidden="true">
          <span className="scrolly-telemetry__label">
            SCROLL TO EXPLORE &nbsp;•&nbsp; {String(progressPct).padStart(2, '0')}%
          </span>
          <div className="scrolly-telemetry__track">
            <div
              className="scrolly-telemetry__fill"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
