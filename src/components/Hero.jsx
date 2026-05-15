import { useEffect, useRef, Suspense } from 'react'
import gsap from 'gsap'
import { Zap } from 'lucide-react'
import HeroScene from './three/HeroScene'

export default function Hero() {
  const containerRef = useRef()
  const labelRef = useRef()
  const headlineRef = useRef()
  const subRef = useRef()
  const ctaRef = useRef()
  const scrollRef = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.6 })

      tl.fromTo(labelRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out' }
      )
      .fromTo(headlineRef.current.querySelectorAll('.word'),
        { opacity: 0, y: 60, rotateX: -20 },
        { opacity: 1, y: 0, rotateX: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08 },
        '-=0.4'
      )
      .fromTo(subRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, ease: 'expo.out' },
        '-=0.6'
      )
      .fromTo(ctaRef.current.children,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out', stagger: 0.1 },
        '-=0.6'
      )
      .fromTo(scrollRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.8 },
        '-=0.2'
      )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  const words = ['Everything', 'is', 'Connected.']

  return (
    <section
      ref={containerRef}
      id="hero"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: 'var(--bg-primary)',
      }}
    >
      {/* 3D Canvas Background */}
      <div className="canvas-wrapper">
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      </div>

      {/* Radial gradient vignette */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse 80% 60% at 50% 50%, transparent 30%, var(--bg-primary) 100%)',
        pointerEvents: 'none',
        zIndex: 1,
      }} />

      {/* Bottom fade */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '30%',
        background: 'linear-gradient(to bottom, transparent, var(--bg-primary))',
        pointerEvents: 'none',
        zIndex: 1,
      }} />

      {/* Hero Content */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        textAlign: 'center',
        padding: '0 1.5rem',
        maxWidth: '900px',
        perspective: '1000px',
      }}>
        {/* Label */}
        <div ref={labelRef} style={{ marginBottom: '2rem', opacity: 0 }}>
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.4rem 1rem',
            border: '1px solid rgba(0, 255, 204, 0.2)',
            borderRadius: '100px',
            background: 'rgba(0, 255, 204, 0.05)',
            fontSize: '0.75rem',
            fontWeight: 600,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--color-ai)',
          }}>
            <Zap size={11} />
            AI Systems Agency
          </span>
        </div>

        {/* Headline */}
        <h1
          ref={headlineRef}
          className="heading-display"
          style={{ marginBottom: '1.5rem', overflow: 'hidden', perspective: '600px' }}
        >
          {words.map((word, i) => (
            <span
              key={i}
              className="word"
              style={{
                display: 'inline-block',
                opacity: 0,
                marginRight: word === 'Connected.' ? 0 : '0.28em',
                background: i === 2
                  ? 'linear-gradient(135deg, var(--color-ai), var(--color-web))'
                  : undefined,
                WebkitBackgroundClip: i === 2 ? 'text' : undefined,
                WebkitTextFillColor: i === 2 ? 'transparent' : undefined,
                backgroundClip: i === 2 ? 'text' : undefined,
              }}
            >
              {word}
            </span>
          ))}
        </h1>

        {/* Subheadline */}
        <p
          ref={subRef}
          style={{
            opacity: 0,
            fontSize: 'clamp(1rem, 2vw, 1.2rem)',
            color: 'var(--text-secondary)',
            lineHeight: 1.7,
            maxWidth: '580px',
            margin: '0 auto 2.5rem',
          }}
        >
          We build AI-powered systems for growth, automation,<br />and digital experiences.
        </p>

        {/* CTA Buttons */}
        <div
          ref={ctaRef}
          style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <CTAButton href="#contact" primary id="hero-cta-primary">Start Project</CTAButton>
          <CTAButton href="#services" id="hero-cta-secondary">Explore Services</CTAButton>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollRef}
        style={{
          position: 'absolute',
          bottom: '2.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          opacity: 0,
        }}
      >
        <span style={{ fontSize: '0.7rem', letterSpacing: '0.15em', color: 'var(--text-subtle)', textTransform: 'uppercase' }}>Scroll</span>
        <ScrollLine />
      </div>
    </section>
  )
}

function CTAButton({ href, children, primary, id }) {
  const ref = useRef()

  const baseStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0.85rem 2rem',
    borderRadius: '100px',
    fontWeight: 600,
    fontSize: '0.9rem',
    textDecoration: 'none',
    letterSpacing: '0.01em',
    cursor: 'pointer',
    transition: 'all 0.35s var(--ease-expo)',
    ...(primary ? {
      background: 'linear-gradient(135deg, var(--color-ai), var(--color-web))',
      color: '#010409',
      border: '1px solid transparent',
    } : {
      background: 'rgba(159, 179, 200, 0.05)',
      color: 'var(--text-secondary)',
      border: '1px solid rgba(159, 179, 200, 0.15)',
    }),
  }

  return (
    <a
      ref={ref}
      href={href}
      id={id}
      style={baseStyle}
      onMouseEnter={e => {
        if (primary) {
          e.currentTarget.style.transform = 'translateY(-2px)'
          e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 255, 204, 0.3)'
        } else {
          e.currentTarget.style.borderColor = 'rgba(159, 179, 200, 0.35)'
          e.currentTarget.style.color = 'var(--text-primary)'
          e.currentTarget.style.transform = 'translateY(-2px)'
        }
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = 'none'
        if (!primary) {
          e.currentTarget.style.borderColor = 'rgba(159, 179, 200, 0.15)'
          e.currentTarget.style.color = 'var(--text-secondary)'
        }
      }}
    >
      {children}
    </a>
  )
}

function ScrollLine() {
  return (
    <div style={{
      width: '1px',
      height: '40px',
      background: 'linear-gradient(to bottom, var(--color-ai), transparent)',
      animation: 'scrollPulse 2s ease-in-out infinite',
    }}>
      <style>{`
        @keyframes scrollPulse {
          0%, 100% { opacity: 0.3; transform: scaleY(0.6) translateY(0); }
          50% { opacity: 1; transform: scaleY(1) translateY(4px); }
        }
      `}</style>
    </div>
  )
}
