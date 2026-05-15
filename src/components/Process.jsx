import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  {
    id: 'step-input',
    number: '01',
    title: 'Input & Discovery',
    desc: 'We map your systems, goals, and data. Every automation starts with clarity.',
    color: 'var(--color-web)',
  },
  {
    id: 'step-build',
    number: '02',
    title: 'Build & Automate',
    desc: 'AI models, workflows, and systems are engineered with surgical precision.',
    color: 'var(--color-ai)',
  },
  {
    id: 'step-deploy',
    number: '03',
    title: 'Deploy & Integrate',
    desc: 'Seamless handoff into your stack — CRMs, websites, social, APIs.',
    color: 'var(--color-growth)',
  },
  {
    id: 'step-grow',
    number: '04',
    title: 'Grow & Scale',
    desc: 'Systems compound. We optimize and expand as your business evolves.',
    color: 'var(--color-creative)',
  },
]

export default function Process() {
  const sectionRef = useRef()
  const headingRef = useRef()
  const stepsRef = useRef()
  const lineRef = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current.children,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.1,
          scrollTrigger: { trigger: headingRef.current, start: 'top 80%' }
        }
      )

      // Animate connecting line
      gsap.fromTo(lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1, duration: 1.5, ease: 'expo.out',
          scrollTrigger: { trigger: stepsRef.current, start: 'top 75%' }
        }
      )

      // Animate steps
      gsap.fromTo(stepsRef.current.children,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: 'expo.out', stagger: 0.15,
          scrollTrigger: { trigger: stepsRef.current, start: 'top 75%' }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="process"
      ref={sectionRef}
      className="section-pad"
      style={{ background: 'var(--bg-primary)', position: 'relative' }}
    >
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(0,255,204,0.12), transparent)',
      }} />

      <div className="container-max">
        <div ref={headingRef} style={{ marginBottom: '5rem', textAlign: 'center' }}>
          <p className="text-label" style={{ marginBottom: '1rem' }}>How We Work</p>
          <h2 className="heading-xl">
            A system, not a service.
          </h2>
          <p style={{
            marginTop: '1.25rem',
            fontSize: '1.05rem',
            color: 'var(--text-secondary)',
            maxWidth: '480px',
            margin: '1.25rem auto 0',
            lineHeight: 1.7,
          }}>
            Every engagement runs through the same disciplined process — from discovery to scale.
          </p>
        </div>

        {/* Steps */}
        <div style={{ position: 'relative' }}>
          {/* Connecting line */}
          <div style={{
            position: 'absolute',
            top: '40px',
            left: '10%',
            right: '10%',
            height: '1px',
            background: 'linear-gradient(90deg, var(--color-web), var(--color-ai), var(--color-growth), var(--color-creative))',
            transformOrigin: 'left',
            zIndex: 0,
          }} ref={lineRef} />

          <div
            ref={stepsRef}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '2rem',
              position: 'relative',
              zIndex: 1,
            }}
          >
            {STEPS.map((step, i) => (
              <ProcessStep key={step.id} step={step} isLast={i === STEPS.length - 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ProcessStep({ step, isLast }) {
  const ref = useRef()

  return (
    <div
      ref={ref}
      id={step.id}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        opacity: 0,
      }}
    >
      {/* Node */}
      <div style={{
        width: '56px',
        height: '56px',
        borderRadius: '50%',
        border: `1.5px solid ${step.color}`,
        background: `${step.color}12`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '1.75rem',
        boxShadow: `0 0 20px ${step.color}25`,
        flexShrink: 0,
        position: 'relative',
      }}>
        <span style={{
          fontSize: '0.7rem',
          fontWeight: 700,
          color: step.color,
          letterSpacing: '0.08em',
        }}>
          {step.number}
        </span>
        {/* Pulse ring */}
        <div style={{
          position: 'absolute',
          inset: '-8px',
          borderRadius: '50%',
          border: `1px solid ${step.color}25`,
          animation: 'nodePulse 2.5s ease-in-out infinite',
        }} />
      </div>

      <h3 style={{
        fontSize: '1rem',
        fontWeight: 700,
        color: 'var(--text-primary)',
        marginBottom: '0.6rem',
        letterSpacing: '-0.01em',
      }}>
        {step.title}
      </h3>

      <p style={{
        fontSize: '0.85rem',
        color: 'var(--text-subtle)',
        lineHeight: 1.65,
      }}>
        {step.desc}
      </p>

      <style>{`
        @keyframes nodePulse {
          0%, 100% { transform: scale(1); opacity: 0.4; }
          50% { transform: scale(1.15); opacity: 0; }
        }
      `}</style>
    </div>
  )
}
