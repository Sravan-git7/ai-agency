import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PILLARS = [
  { label: 'Systems-first thinking', desc: 'We architect before we build. Every output is engineered for longevity.' },
  { label: 'AI-native execution', desc: 'We don\'t bolt AI onto legacy workflows — we design with intelligence from day one.' },
  { label: 'Creative precision', desc: 'Premium visuals and motion design that turns attention into trust.' },
  { label: 'Zero fluff', desc: 'No retainers with no output. Every engagement has a clear outcome.' },
]

export default function WhyUs() {
  const sectionRef = useRef()
  const headingRef = useRef()
  const listRef = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1, y: 0, duration: 1.2, ease: 'expo.out',
          scrollTrigger: { trigger: headingRef.current, start: 'top 80%' }
        }
      )
      gsap.fromTo(listRef.current.children,
        { opacity: 0, x: -30 },
        {
          opacity: 1, x: 0, duration: 0.9, ease: 'expo.out', stagger: 0.12,
          scrollTrigger: { trigger: listRef.current, start: 'top 80%' }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="section-pad"
      style={{
        background: 'var(--bg-primary)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Ambient glow background */}
      <div style={{
        position: 'absolute',
        top: '50%', left: '60%',
        transform: 'translate(-50%, -50%)',
        width: '600px',
        height: '600px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0,255,204,0.04), transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(191,0,255,0.15), transparent)',
      }} />

      <div className="container-max">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '6rem',
          alignItems: 'center',
        }}>
          {/* Left: Large quote */}
          <div ref={headingRef} style={{ opacity: 0 }}>
            <p className="text-label" style={{ marginBottom: '2rem' }}>Why Engarise</p>
            <h2 style={{
              fontSize: 'clamp(2.2rem, 4.5vw, 3.5rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              color: 'var(--text-primary)',
            }}>
              Intelligence.<br />
              <span style={{ color: 'var(--text-subtle)', fontWeight: 300 }}>Creativity.</span><br />
              <span className="gradient-text-ai">Systems.</span>
            </h2>
            <p style={{
              marginTop: '2rem',
              fontSize: '1.05rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.75,
              maxWidth: '380px',
            }}>
              Most agencies deliver deliverables. We deliver outcomes. Every system we build compounds value over time.
            </p>
          </div>

          {/* Right: Pillars */}
          <div ref={listRef}>
            {PILLARS.map((pillar, i) => (
              <PillarItem key={i} {...pillar} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function PillarItem({ label, desc, index }) {
  const ref = useRef()

  return (
    <div
      ref={ref}
      style={{
        padding: '1.5rem 0',
        borderBottom: '1px solid rgba(159,179,200,0.06)',
        opacity: 0,
        transition: 'border-color 0.3s ease',
        cursor: 'default',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderBottomColor = 'rgba(0,255,204,0.2)'
        gsap.to(e.currentTarget.querySelector('.pillar-label'), {
          x: 6, duration: 0.3, ease: 'expo.out'
        })
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderBottomColor = 'rgba(159,179,200,0.06)'
        gsap.to(e.currentTarget.querySelector('.pillar-label'), {
          x: 0, duration: 0.4, ease: 'expo.out'
        })
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
        <span style={{
          fontSize: '0.65rem',
          fontWeight: 700,
          color: 'var(--color-ai)',
          letterSpacing: '0.1em',
          opacity: 0.7,
        }}>
          0{index + 1}
        </span>
        <h3 className="pillar-label" style={{
          fontSize: '1rem',
          fontWeight: 700,
          color: 'var(--text-primary)',
          letterSpacing: '-0.01em',
        }}>
          {label}
        </h3>
      </div>
      <p style={{ fontSize: '0.875rem', color: 'var(--text-subtle)', lineHeight: 1.65 }}>
        {desc}
      </p>
    </div>
  )
}
