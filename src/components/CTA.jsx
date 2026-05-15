import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function CTA() {
  const sectionRef = useRef()
  const contentRef = useRef()
  const orbsRef = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(contentRef.current.children,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.12,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' }
        }
      )

      // Floating orbs ambient animation
      gsap.to('.cta-orb-1', {
        y: -20, duration: 4, ease: 'sine.inOut', yoyo: true, repeat: -1,
      })
      gsap.to('.cta-orb-2', {
        y: 15, duration: 5, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.5,
      })
      gsap.to('.cta-orb-3', {
        y: -12, duration: 3.5, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.8,
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section-pad"
      style={{
        background: 'var(--bg-secondary)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Ambient orbs */}
      <div ref={orbsRef}>
        <Orb className="cta-orb-1" style={{ top: '10%', left: '5%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(0,255,204,0.06), transparent 70%)' }} />
        <Orb className="cta-orb-2" style={{ bottom: '5%', right: '5%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(0,170,255,0.05), transparent 70%)' }} />
        <Orb className="cta-orb-3" style={{ top: '40%', right: '25%', width: '250px', height: '250px', background: 'radial-gradient(circle, rgba(191,0,255,0.04), transparent 70%)' }} />
      </div>

      {/* Network lines SVG */}
      <NetworkLines />

      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(0,255,204,0.2), transparent)',
      }} />

      <div className="container-max" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <div ref={contentRef}>
          <p className="text-label" style={{ marginBottom: '2rem' }}>Ready?</p>

          <h2
            style={{
              fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
              fontWeight: 800,
              letterSpacing: '-0.04em',
              lineHeight: 1.05,
              marginBottom: '1.5rem',
              color: 'var(--text-primary)',
              opacity: 0,
            }}
          >
            Ready to Build<br />
            <span className="gradient-text-ai">Your System?</span>
          </h2>

          <p style={{
            fontSize: '1.1rem',
            color: 'var(--text-secondary)',
            maxWidth: '480px',
            margin: '0 auto 3rem',
            lineHeight: 1.7,
            opacity: 0,
          }}>
            Tell us what you're building. We'll show you how to automate, scale, and win.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', opacity: 0 }}>
            <MagneticButton href="mailto:hello@engarise.com" primary id="cta-primary-btn">
              Start a Project <ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton href="#services" id="cta-secondary-btn">
              Explore Services
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  )
}

function MagneticButton({ href, children, primary, id }) {
  const ref = useRef()

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = (e.clientX - cx) * 0.25
    const dy = (e.clientY - cy) * 0.25
    gsap.to(ref.current, { x: dx, y: dy, duration: 0.3, ease: 'expo.out' })
  }

  const handleMouseLeave = () => {
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.6, ease: 'expo.out' })
  }

  return (
    <a
      ref={ref}
      href={href}
      id={id}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.5rem',
        padding: '1rem 2.25rem',
        borderRadius: '100px',
        fontWeight: 600,
        fontSize: '0.95rem',
        textDecoration: 'none',
        letterSpacing: '0.01em',
        cursor: 'pointer',
        transition: 'box-shadow 0.35s ease, background 0.3s ease',
        ...(primary ? {
          background: 'linear-gradient(135deg, var(--color-ai), var(--color-web))',
          color: '#010409',
          border: '1px solid transparent',
          boxShadow: '0 4px 20px rgba(0, 255, 204, 0.25)',
        } : {
          background: 'transparent',
          color: 'var(--text-secondary)',
          border: '1px solid rgba(159, 179, 200, 0.2)',
        }),
      }}
      onMouseEnter={e => {
        if (primary) {
          e.currentTarget.style.boxShadow = '0 8px 40px rgba(0, 255, 204, 0.45)'
        } else {
          e.currentTarget.style.borderColor = 'rgba(159,179,200,0.5)'
          e.currentTarget.style.color = 'var(--text-primary)'
        }
      }}
      onMouseLeave2={e => {
        if (primary) e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 255, 204, 0.25)'
        else {
          e.currentTarget.style.borderColor = 'rgba(159,179,200,0.2)'
          e.currentTarget.style.color = 'var(--text-secondary)'
        }
      }}
    >
      {children}
    </a>
  )
}

function Orb({ className, style }) {
  return (
    <div
      className={className}
      style={{
        position: 'absolute',
        borderRadius: '50%',
        pointerEvents: 'none',
        ...style,
      }}
    />
  )
}

function NetworkLines() {
  return (
    <svg
      style={{
        position: 'absolute', inset: 0, width: '100%', height: '100%',
        opacity: 0.06, pointerEvents: 'none', zIndex: 0,
      }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="lineGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00ffcc" />
          <stop offset="100%" stopColor="#00aaff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Connecting network lines */}
      {[
        [50, 50, 20, 20], [50, 50, 80, 15], [50, 50, 85, 75],
        [50, 50, 15, 80], [50, 50, 50, 5], [50, 50, 95, 45],
        [20, 20, 80, 15], [80, 15, 85, 75], [85, 75, 15, 80],
      ].map(([x1, y1, x2, y2], i) => (
        <line
          key={i}
          x1={`${x1}%`} y1={`${y1}%`}
          x2={`${x2}%`} y2={`${y2}%`}
          stroke="url(#lineGrad)"
          strokeWidth="1"
        />
      ))}
      {/* Nodes */}
      {[[50, 50], [20, 20], [80, 15], [85, 75], [15, 80], [50, 5], [95, 45]].map(([cx, cy], i) => (
        <circle key={i} cx={`${cx}%`} cy={`${cy}%`} r="2.5" fill="#00ffcc" opacity="0.8" />
      ))}
    </svg>
  )
}
