import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const CAPABILITIES = [
  {
    id: 'cap-web',
    tag: 'Web Development',
    color: 'var(--color-web)',
    bg: 'rgba(0,170,255,0.05)',
    border: 'rgba(0,170,255,0.15)',
    visual: <WebVisual />,
    label: 'Live Preview',
  },
  {
    id: 'cap-ai',
    tag: 'AI Chatbot',
    color: 'var(--color-ai)',
    bg: 'rgba(0,255,204,0.05)',
    border: 'rgba(0,255,204,0.15)',
    visual: <ChatVisual />,
    label: 'Response Stream',
  },
  {
    id: 'cap-linkedin',
    tag: 'LinkedIn Growth',
    color: 'var(--color-growth)',
    bg: 'rgba(255,107,0,0.05)',
    border: 'rgba(255,107,0,0.15)',
    visual: <GrowthVisual />,
    label: 'Engagement Spike',
  },
  {
    id: 'cap-edit',
    tag: 'Video Editing',
    color: 'var(--color-creative)',
    bg: 'rgba(191,0,255,0.05)',
    border: 'rgba(191,0,255,0.15)',
    visual: <EditVisual />,
    label: 'Timeline Cut',
  },
]

export default function Capabilities() {
  const sectionRef = useRef()
  const headingRef = useRef()
  const [activeIdx, setActiveIdx] = useState(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current.children,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.1,
          scrollTrigger: { trigger: headingRef.current, start: 'top 80%' }
        }
      )
    }, sectionRef)

    const interval = setInterval(() => {
      setActiveIdx(prev => (prev + 1) % CAPABILITIES.length)
    }, 3500)

    return () => {
      ctx.revert()
      clearInterval(interval)
    }
  }, [])

  const active = CAPABILITIES[activeIdx]

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      className="section-pad"
      style={{ background: 'var(--bg-secondary)', position: 'relative' }}
    >
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(0,170,255,0.15), transparent)',
      }} />

      <div className="container-max">
        <div ref={headingRef} style={{ marginBottom: '4rem' }}>
          <p className="text-label" style={{ marginBottom: '1rem' }}>Capabilities</p>
          <h2 className="heading-xl">
            Watch the system<br />
            <span className="gradient-text-ai">come alive.</span>
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '3rem',
          alignItems: 'center',
        }}>
          {/* Left: Tab selectors */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {CAPABILITIES.map((cap, i) => (
              <button
                key={cap.id}
                id={cap.id}
                onClick={() => setActiveIdx(i)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '1.25rem 1.5rem',
                  borderRadius: '12px',
                  border: `1px solid ${i === activeIdx ? cap.border : 'rgba(159,179,200,0.08)'}`,
                  background: i === activeIdx ? cap.bg : 'transparent',
                  cursor: 'pointer',
                  transition: 'all 0.4s var(--ease-expo)',
                  textAlign: 'left',
                }}
              >
                <div style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: i === activeIdx ? cap.color : 'var(--text-subtle)',
                  transition: 'background 0.3s ease',
                  boxShadow: i === activeIdx ? `0 0 10px ${cap.color}` : 'none',
                  flexShrink: 0,
                }} />
                <div>
                  <div style={{
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    color: i === activeIdx ? 'var(--text-primary)' : 'var(--text-subtle)',
                    transition: 'color 0.3s ease',
                    marginBottom: '0.2rem',
                  }}>
                    {cap.tag}
                  </div>
                  <div style={{
                    fontSize: '0.75rem',
                    color: i === activeIdx ? cap.color : 'transparent',
                    transition: 'color 0.3s ease',
                    letterSpacing: '0.08em',
                  }}>
                    {cap.label}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Right: Visual display */}
          <CapabilityDisplay key={activeIdx} cap={active} />
        </div>
      </div>
    </section>
  )
}

function CapabilityDisplay({ cap }) {
  const ref = useRef()

  useEffect(() => {
    gsap.fromTo(ref.current,
      { opacity: 0, y: 20, scale: 0.97 },
      { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'expo.out' }
    )
  }, [])

  return (
    <div
      ref={ref}
      style={{
        borderRadius: '20px',
        border: `1px solid ${cap.border}`,
        background: cap.bg,
        padding: '2.5rem',
        minHeight: '320px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{
        position: 'absolute',
        top: '-60px',
        right: '-60px',
        width: '200px',
        height: '200px',
        borderRadius: '50%',
        background: `radial-gradient(circle, ${cap.color}15, transparent 70%)`,
        pointerEvents: 'none',
      }} />
      {cap.visual}
    </div>
  )
}

// --- Mini Visuals ---

function WebVisual() {
  return (
    <div style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>
      <div style={{ color: 'var(--color-web)', marginBottom: '1rem', fontSize: '0.75rem', opacity: 0.6, letterSpacing: '0.1em' }}>ASSEMBLING UI</div>
      {['nav', 'hero', 'section', 'footer'].map((tag, i) => (
        <div key={tag} style={{
          marginBottom: '0.5rem',
          padding: '0.4rem 0.8rem',
          borderRadius: '6px',
          background: 'rgba(0,170,255,0.07)',
          border: '1px solid rgba(0,170,255,0.15)',
          color: 'var(--color-web)',
          animation: `fadeSlideIn 0.4s ease ${i * 0.12}s both`,
          opacity: 0,
        }}>
          <span style={{ opacity: 0.4 }}>&lt;</span>{tag}<span style={{ opacity: 0.4 }}>&gt;</span>
        </div>
      ))}
      <style>{`@keyframes fadeSlideIn { from { opacity:0; transform: translateX(-10px); } to { opacity:1; transform: none; } }`}</style>
    </div>
  )
}

function ChatVisual() {
  const messages = [
    { role: 'user', text: 'What are my open tickets?' },
    { role: 'ai', text: 'You have 3 open tickets. Priority: #421 (critical), #418 (high), #402 (medium).' },
    { role: 'user', text: 'Summarize #421' },
    { role: 'ai', text: 'Ticket #421 — Payment gateway timeout on checkout. Estimated fix: 2h. Assigned to backend.' },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
      <div style={{ color: 'var(--color-ai)', fontSize: '0.75rem', opacity: 0.6, letterSpacing: '0.1em', marginBottom: '0.5rem' }}>AI RESPONSE STREAM</div>
      {messages.map((m, i) => (
        <div key={i} style={{
          display: 'flex',
          justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start',
          animation: `fadeSlideIn 0.35s ease ${i * 0.15}s both`,
          opacity: 0,
        }}>
          <div style={{
            maxWidth: '80%',
            padding: '0.55rem 0.9rem',
            borderRadius: '10px',
            fontSize: '0.8rem',
            lineHeight: 1.5,
            background: m.role === 'ai' ? 'rgba(0,255,204,0.08)' : 'rgba(159,179,200,0.08)',
            border: m.role === 'ai' ? '1px solid rgba(0,255,204,0.15)' : '1px solid rgba(159,179,200,0.1)',
            color: m.role === 'ai' ? 'var(--color-ai)' : 'var(--text-secondary)',
          }}>
            {m.text}
          </div>
        </div>
      ))}
    </div>
  )
}

function GrowthVisual() {
  const bars = [20, 35, 28, 55, 48, 72, 65, 91, 88, 100]

  return (
    <div>
      <div style={{ color: 'var(--color-growth)', fontSize: '0.75rem', opacity: 0.6, letterSpacing: '0.1em', marginBottom: '1.5rem' }}>ENGAGEMENT GROWTH</div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '6px', height: '120px' }}>
        {bars.map((h, i) => (
          <div key={i} style={{
            flex: 1,
            borderRadius: '4px 4px 0 0',
            background: `linear-gradient(to top, var(--color-growth), rgba(255,107,0,0.3))`,
            height: `${h}%`,
            animation: `barRise 0.5s ease ${i * 0.06}s both`,
            transformOrigin: 'bottom',
          }} />
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem' }}>
        <span style={{ fontSize: '0.7rem', color: 'var(--text-subtle)' }}>Jan</span>
        <span style={{ fontSize: '0.7rem', color: 'var(--color-growth)', fontWeight: 600 }}>+400% reach</span>
      </div>
      <style>{`@keyframes barRise { from { transform: scaleY(0); opacity: 0; } to { transform: scaleY(1); opacity: 1; } }`}</style>
    </div>
  )
}

function EditVisual() {
  const clips = [
    { color: 'var(--color-creative)', w: '35%', label: 'Intro' },
    { color: '#8800bb', w: '20%', label: 'B-Roll' },
    { color: 'var(--color-creative)', w: '25%', label: 'Hook' },
    { color: '#6600aa', w: '15%', label: 'CTA' },
  ]

  return (
    <div>
      <div style={{ color: 'var(--color-creative)', fontSize: '0.75rem', opacity: 0.6, letterSpacing: '0.1em', marginBottom: '1.5rem' }}>TIMELINE</div>
      {['Video', 'Audio', 'FX'].map((track, ti) => (
        <div key={track} style={{ marginBottom: '0.7rem' }}>
          <div style={{ fontSize: '0.65rem', color: 'var(--text-subtle)', marginBottom: '0.3rem', letterSpacing: '0.06em' }}>{track}</div>
          <div style={{ display: 'flex', gap: '3px', height: '22px' }}>
            {clips.map((clip, i) => (
              <div key={i} style={{
                width: clip.w,
                borderRadius: '3px',
                background: ti === 0 ? clip.color : `${clip.color}60`,
                border: `1px solid ${clip.color}50`,
                display: 'flex',
                alignItems: 'center',
                paddingLeft: '6px',
                overflow: 'hidden',
                animation: `slideIn 0.35s ease ${(ti * 4 + i) * 0.04}s both`,
                opacity: 0,
              }}>
                {ti === 0 && <span style={{ fontSize: '0.6rem', color: 'white', opacity: 0.7, whiteSpace: 'nowrap' }}>{clip.label}</span>}
              </div>
            ))}
          </div>
        </div>
      ))}
      <div style={{ marginTop: '0.5rem', fontSize: '0.7rem', color: 'var(--color-creative)', opacity: 0.6 }}>
        ▶ 0:00 — 0:47 — Export Ready
      </div>
      <style>{`@keyframes slideIn { from { transform: translateX(-8px); opacity: 0; } to { transform: none; opacity: 1; } }`}</style>
    </div>
  )
}
