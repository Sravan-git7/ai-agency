export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      style={{
        background: 'var(--bg-primary)',
        borderTop: '1px solid rgba(159,179,200,0.06)',
        padding: '3rem 2rem',
      }}
    >
      <div className="container-max" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1.5rem',
      }}>
        {/* Logo + tagline */}
        <div>
          <div style={{
            fontWeight: 800,
            fontSize: '1rem',
            letterSpacing: '-0.02em',
            color: 'var(--text-primary)',
            marginBottom: '0.35rem',
          }}>
            Engarise
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-subtle)' }}>
            AI-powered systems for the future.
          </div>
        </div>

        {/* Links */}
        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
          {['Services', 'Work', 'Process', 'Contact'].map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              style={{
                fontSize: '0.8rem',
                color: 'var(--text-subtle)',
                textDecoration: 'none',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--text-primary)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-subtle)'}
            >
              {link}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <div style={{ fontSize: '0.75rem', color: 'var(--text-subtle)' }}>
          © {year} Engarise. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
