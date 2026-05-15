import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Bot, Zap, Globe, Video, Sparkles,
  Search, Cpu
} from 'lucide-react'

// Custom LinkedIn icon (not in this lucide-react version)
function LinkedInIcon({ size = 18, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
      <rect x="2" y="9" width="4" height="12" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="4" cy="4" r="2" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

gsap.registerPlugin(ScrollTrigger)

const SERVICES = [
  {
    id: 'ai-automation',
    icon: Zap,
    title: 'AI Automation',
    desc: 'End-to-end workflow automation that eliminates repetitive tasks and scales operations without headcount.',
    color: 'var(--color-ai)',
    accent: 'rgba(0,255,204,0.08)',
    border: 'rgba(0,255,204,0.15)',
  },
  {
    id: 'ai-chatbots',
    icon: Bot,
    title: 'AI Chatbots',
    desc: 'Intelligent conversational agents trained on your business — support, sales, and onboarding, fully automated.',
    color: 'var(--color-ai)',
    accent: 'rgba(0,255,204,0.06)',
    border: 'rgba(0,255,204,0.12)',
  },
  {
    id: 'linkedin-growth',
    icon: LinkedInIcon,
    title: 'LinkedIn AI Growth',
    desc: 'AI-driven content systems that build authority, attract leads, and grow your professional presence on autopilot.',
    color: 'var(--color-growth)',
    accent: 'rgba(255,107,0,0.08)',
    border: 'rgba(255,107,0,0.15)',
  },
  {
    id: 'web-dev',
    icon: Globe,
    title: 'Web Development',
    desc: 'Premium digital experiences for small businesses — fast, beautiful, and built to convert.',
    color: 'var(--color-web)',
    accent: 'rgba(0,170,255,0.08)',
    border: 'rgba(0,170,255,0.15)',
  },
  {
    id: 'video-editing',
    icon: Video,
    title: 'Video Editing',
    desc: 'Cinematic post-production — brand videos, reels, and content that commands attention.',
    color: 'var(--color-creative)',
    accent: 'rgba(191,0,255,0.08)',
    border: 'rgba(191,0,255,0.15)',
  },
  {
    id: 'motion-graphics',
    icon: Sparkles,
    title: 'Motion Graphics',
    desc: 'Animated identities and motion design that elevate your brand into a premium visual experience.',
    color: 'var(--color-creative)',
    accent: 'rgba(191,0,255,0.06)',
    border: 'rgba(191,0,255,0.12)',
  },
  {
    id: 'seo-systems',
    icon: Search,
    title: 'SEO Systems',
    desc: 'Data-driven search strategies that drive compounding organic growth — built to outrank, long-term.',
    color: 'var(--color-web)',
    accent: 'rgba(0,170,255,0.06)',
    border: 'rgba(0,170,255,0.12)',
  },
  {
    id: 'micro-saas',
    icon: Cpu,
    title: 'Micro-SaaS',
    desc: 'Focused software products that solve niche problems — from idea to revenue-generating product.',
    color: 'var(--color-ai)',
    accent: 'rgba(0,255,204,0.05)',
    border: 'rgba(0,255,204,0.1)',
  },
]

export default function Services() {
  const sectionRef = useRef()
  const headingRef = useRef()
  const gridRef = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current.children,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.1,
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 80%',
          }
        }
      )

      gsap.fromTo(gridRef.current.children,
        { opacity: 0, y: 50, scale: 0.96 },
        {
          opacity: 1, y: 0, scale: 1, duration: 0.9, ease: 'expo.out', stagger: 0.07,
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 80%',
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="services"
      ref={sectionRef}
      className="section-pad"
      style={{ background: 'var(--bg-primary)', position: 'relative' }}
    >
      {/* Subtle gradient backdrop */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(0,255,204,0.2), transparent)',
      }} />

      <div className="container-max">
        {/* Section Header */}
        <div ref={headingRef} style={{ marginBottom: '5rem' }}>
          <p className="text-label" style={{ marginBottom: '1rem' }}>What We Build</p>
          <h2 className="heading-xl" style={{ maxWidth: '600px' }}>
            Services engineered<br />
            <span className="gradient-text-ai">for results.</span>
          </h2>
        </div>

        {/* Services Grid */}
        <div
          ref={gridRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {SERVICES.map((service) => (
            <ServiceBlock key={service.id} {...service} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceBlock({ id, icon: Icon, title, desc, color, accent, border }) {
  const ref = useRef()
  const glowRef = useRef()
  const iconRef = useRef()

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    if (glowRef.current) {
      glowRef.current.style.background = `radial-gradient(300px circle at ${x}px ${y}px, ${color}18, transparent 60%)`
    }
  }

  const handleMouseEnter = () => {
    gsap.to(ref.current, { y: -4, duration: 0.4, ease: 'expo.out' })
    gsap.to(iconRef.current, { scale: 1.1, duration: 0.3, ease: 'expo.out' })
  }

  const handleMouseLeave = () => {
    gsap.to(ref.current, { y: 0, duration: 0.5, ease: 'expo.out' })
    gsap.to(iconRef.current, { scale: 1, duration: 0.3, ease: 'expo.out' })
    if (glowRef.current) glowRef.current.style.background = 'transparent'
  }

  return (
    <div
      ref={ref}
      id={id}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        position: 'relative',
        padding: '2rem',
        borderRadius: '16px',
        border: `1px solid ${border}`,
        background: accent,
        cursor: 'default',
        overflow: 'hidden',
        transition: 'border-color 0.3s ease',
      }}
    >
      {/* Cursor glow */}
      <div ref={glowRef} style={{
        position: 'absolute',
        inset: 0,
        borderRadius: '16px',
        pointerEvents: 'none',
        transition: 'background 0.15s ease',
      }} />

      {/* Icon */}
      <div ref={iconRef} style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '42px',
        height: '42px',
        borderRadius: '10px',
        background: `${color}18`,
        border: `1px solid ${color}30`,
        marginBottom: '1.25rem',
      }}>
        <Icon size={18} color={color} strokeWidth={1.75} />
      </div>

      {/* Title */}
      <h3 style={{
        fontSize: '1rem',
        fontWeight: 700,
        color: 'var(--text-primary)',
        marginBottom: '0.6rem',
        letterSpacing: '-0.01em',
      }}>
        {title}
      </h3>

      {/* Description */}
      <p style={{
        fontSize: '0.875rem',
        color: 'var(--text-subtle)',
        lineHeight: 1.65,
      }}>
        {desc}
      </p>

      {/* Bottom accent bar */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: '2rem',
        right: '2rem',
        height: '1px',
        background: `linear-gradient(90deg, transparent, ${color}40, transparent)`,
      }} />
    </div>
  )
}
