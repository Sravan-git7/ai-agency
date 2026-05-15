import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const PROJECTS = [
  {
    id: 'work-ecom',
    title: 'E-Commerce AI Engine',
    category: 'AI Automation',
    metric: '+340% order velocity',
    color: 'var(--color-ai)',
    bg: 'rgba(0,255,204,0.05)',
    border: 'rgba(0,255,204,0.12)',
    desc: 'Replaced manual inventory and reorder systems with a fully autonomous AI engine.',
  },
  {
    id: 'work-linkedin',
    title: 'LinkedIn Authority System',
    category: 'LinkedIn AI Growth',
    metric: '1.2M impressions / month',
    color: 'var(--color-growth)',
    bg: 'rgba(255,107,0,0.05)',
    border: 'rgba(255,107,0,0.12)',
    desc: 'Built an AI content engine that turned a silent founder into a top-1% LinkedIn voice.',
  },
  {
    id: 'work-saas',
    title: 'Micro-SaaS Dashboard',
    category: 'Micro-SaaS',
    metric: '$12K MRR in 90 days',
    color: 'var(--color-web)',
    bg: 'rgba(0,170,255,0.05)',
    border: 'rgba(0,170,255,0.12)',
    desc: 'From idea to revenue-generating product in a single sprint — analytics for agencies.',
  },
  {
    id: 'work-brand',
    title: 'Brand Motion System',
    category: 'Motion Graphics',
    metric: '3× brand recall',
    color: 'var(--color-creative)',
    bg: 'rgba(191,0,255,0.05)',
    border: 'rgba(191,0,255,0.12)',
    desc: 'Complete motion identity — from logo animation to full campaign visuals.',
  },
]

export default function Work() {
  const sectionRef = useRef()
  const headingRef = useRef()
  const gridRef = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current.children,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.1,
          scrollTrigger: { trigger: headingRef.current, start: 'top 80%' }
        }
      )
      gsap.fromTo(gridRef.current.children,
        { opacity: 0, y: 60, scale: 0.96 },
        {
          opacity: 1, y: 0, scale: 1, duration: 0.9, ease: 'expo.out', stagger: 0.1,
          scrollTrigger: { trigger: gridRef.current, start: 'top 80%' }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="work"
      ref={sectionRef}
      className="section-pad"
      style={{ background: 'var(--bg-secondary)', position: 'relative' }}
    >
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(255,107,0,0.15), transparent)',
      }} />

      <div className="container-max">
        <div ref={headingRef} style={{ marginBottom: '4rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <p className="text-label" style={{ marginBottom: '1rem' }}>Selected Work</p>
            <h2 className="heading-xl">
              Results that<br />
              <span className="gradient-text-ai">speak for themselves.</span>
            </h2>
          </div>
          <a href="#contact" style={{
            color: 'var(--text-subtle)',
            textDecoration: 'none',
            fontSize: '0.875rem',
            fontWeight: 500,
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            transition: 'color 0.3s ease',
          }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--text-primary)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-subtle)'}
          >
            Start a project <ArrowUpRight size={14} />
          </a>
        </div>

        <div
          ref={gridRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {PROJECTS.map(p => <WorkCard key={p.id} {...p} />)}
        </div>
      </div>
    </section>
  )
}

function WorkCard({ id, title, category, metric, color, bg, border, desc }) {
  const ref = useRef()
  const arrowRef = useRef()

  return (
    <div
      ref={ref}
      id={id}
      style={{
        padding: '2rem',
        borderRadius: '18px',
        border: `1px solid ${border}`,
        background: bg,
        position: 'relative',
        overflow: 'hidden',
        cursor: 'default',
        transition: 'border-color 0.3s ease',
        opacity: 0,
      }}
      onMouseEnter={() => {
        gsap.to(ref.current, { y: -4, duration: 0.4, ease: 'expo.out' })
        ref.current.style.borderColor = color
        gsap.to(arrowRef.current, { x: 3, y: -3, opacity: 1, duration: 0.3, ease: 'expo.out' })
      }}
      onMouseLeave={() => {
        gsap.to(ref.current, { y: 0, duration: 0.5, ease: 'expo.out' })
        ref.current.style.borderColor = border
        gsap.to(arrowRef.current, { x: 0, y: 0, opacity: 0.4, duration: 0.3, ease: 'expo.out' })
      }}
    >
      {/* Background glow corner */}
      <div style={{
        position: 'absolute',
        top: '-40px',
        right: '-40px',
        width: '140px',
        height: '140px',
        borderRadius: '50%',
        background: `radial-gradient(circle, ${color}18, transparent 70%)`,
        pointerEvents: 'none',
      }} />

      {/* Top row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
        <span style={{
          fontSize: '0.7rem',
          fontWeight: 600,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: color,
          padding: '0.3rem 0.7rem',
          border: `1px solid ${color}30`,
          borderRadius: '100px',
          background: `${color}10`,
        }}>
          {category}
        </span>
        <div ref={arrowRef} style={{ opacity: 0.4, transition: 'opacity 0.3s ease' }}>
          <ArrowUpRight size={16} color={color} />
        </div>
      </div>

      {/* Metric */}
      <div style={{
        fontSize: 'clamp(1.4rem, 3vw, 1.9rem)',
        fontWeight: 800,
        color: color,
        letterSpacing: '-0.03em',
        marginBottom: '0.5rem',
        lineHeight: 1.1,
      }}>
        {metric}
      </div>

      {/* Title */}
      <h3 style={{
        fontSize: '1.05rem',
        fontWeight: 600,
        color: 'var(--text-primary)',
        marginBottom: '0.75rem',
        letterSpacing: '-0.01em',
      }}>
        {title}
      </h3>

      {/* Desc */}
      <p style={{ fontSize: '0.85rem', color: 'var(--text-subtle)', lineHeight: 1.65 }}>
        {desc}
      </p>

      {/* Bottom line */}
      <div style={{
        position: 'absolute',
        bottom: 0, left: '2rem', right: '2rem',
        height: '1px',
        background: `linear-gradient(90deg, transparent, ${color}35, transparent)`,
      }} />
    </div>
  )
}
