import { useEffect, useRef, useState } from 'react'

const links = ['About us', 'Services', 'Our Fleet', 'Gallery', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const nav = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav ref={nav} style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      padding: '0 40px',
      height: 72,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: scrolled ? 'rgba(0,0,0,0.92)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(253,224,33,0.15)' : 'none',
      transition: 'all 0.5s cubic-bezier(0.16,1,0.3,1)',
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 32, height: 32, background: '#FDE021',
          clipPath: 'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)',
        }} />
        <span style={{ fontWeight: 800, fontSize: 16, letterSpacing: '0.08em', color: '#fff' }}>
          AIR <span style={{ color: '#FDE021' }}>GHANA</span>
        </span>
      </div>

      {/* Desktop links */}
      <div style={{ display: 'flex', gap: 36, alignItems: 'center' }}>
        {links.map(l => (
          <a key={l} href={`#${l.toLowerCase().replace(' ', '-')}`} style={{
            fontSize: 13, fontWeight: 500, letterSpacing: '0.06em',
            color: '#fff', opacity: 0.75,
            transition: 'opacity 0.2s, color 0.2s',
            textTransform: 'uppercase',
          }}
          onMouseEnter={e => { e.target.style.opacity = 1; e.target.style.color = '#FDE021' }}
          onMouseLeave={e => { e.target.style.opacity = 0.75; e.target.style.color = '#fff' }}>
            {l}
          </a>
        ))}
        <button style={{
          background: '#FDE021', color: '#000', padding: '10px 24px',
          borderRadius: 0, fontWeight: 700, fontSize: 12,
          letterSpacing: '0.1em', textTransform: 'uppercase',
          transition: 'background 0.2s, transform 0.2s',
        }}
        onMouseEnter={e => { e.currentTarget.style.background = '#fff' }}
        onMouseLeave={e => { e.currentTarget.style.background = '#FDE021' }}>
          Book Cargo
        </button>
      </div>
    </nav>
  )
}
