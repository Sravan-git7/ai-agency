import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
]

export default function Navbar() {
  const navRef = useRef()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    // Entrance animation
    gsap.fromTo(
      navRef.current,
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: 'expo.out', delay: 0.3 }
    )

    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      ref={navRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: '1.25rem 2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'background 0.4s ease, backdrop-filter 0.4s ease, border-bottom 0.4s ease',
        background: scrolled ? 'rgba(1, 4, 9, 0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(159,179,200,0.06)' : '1px solid transparent',
      }}
    >
      {/* Logo */}
      <a href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <LogoMark />
        <span style={{
          fontWeight: 800,
          fontSize: '1.1rem',
          letterSpacing: '-0.02em',
          color: 'var(--text-primary)',
        }}>
          Engarise
        </span>
      </a>

      {/* Links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }}>
        {NAV_LINKS.map(({ label, href }) => (
          <NavLink key={label} href={href}>{label}</NavLink>
        ))}
      </div>

      {/* CTA */}
      <a
        href="#contact"
        id="nav-cta"
        style={{
          padding: '0.55rem 1.4rem',
          borderRadius: '100px',
          border: '1px solid rgba(0, 255, 204, 0.35)',
          background: 'rgba(0, 255, 204, 0.07)',
          color: 'var(--color-ai)',
          fontSize: '0.85rem',
          fontWeight: 600,
          textDecoration: 'none',
          letterSpacing: '0.01em',
          transition: 'all 0.3s var(--ease-expo)',
          cursor: 'pointer',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.background = 'rgba(0, 255, 204, 0.15)'
          e.currentTarget.style.borderColor = 'rgba(0, 255, 204, 0.7)'
          e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 255, 204, 0.2)'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = 'rgba(0, 255, 204, 0.07)'
          e.currentTarget.style.borderColor = 'rgba(0, 255, 204, 0.35)'
          e.currentTarget.style.boxShadow = 'none'
        }}
      >
        Start Project
      </a>
    </nav>
  )
}

function NavLink({ href, children }) {
  const lineRef = useRef()

  return (
    <a
      href={href}
      style={{
        color: 'var(--text-secondary)',
        textDecoration: 'none',
        fontSize: '0.875rem',
        fontWeight: 500,
        letterSpacing: '0.01em',
        position: 'relative',
        paddingBottom: '2px',
        transition: 'color 0.3s ease',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.color = 'var(--text-primary)'
        if (lineRef.current) gsap.to(lineRef.current, { scaleX: 1, duration: 0.3, ease: 'expo.out' })
      }}
      onMouseLeave={e => {
        e.currentTarget.style.color = 'var(--text-secondary)'
        if (lineRef.current) gsap.to(lineRef.current, { scaleX: 0, duration: 0.25, ease: 'expo.in' })
      }}
    >
      {children}
      <span
        ref={lineRef}
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '1px',
          background: 'var(--color-ai)',
          transform: 'scaleX(0)',
          transformOrigin: 'left',
        }}
      />
    </a>
  )
}

function LogoMark() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="11" cy="11" r="4" fill="#00ffcc" opacity="0.9" />
      <circle cx="11" cy="11" r="9" stroke="#00ffcc" strokeWidth="1" opacity="0.25" />
      <circle cx="11" cy="11" r="5.5" stroke="#00aaff" strokeWidth="0.75" opacity="0.4" />
    </svg>
  )
}
