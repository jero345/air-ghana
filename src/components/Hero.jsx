import { useEffect, useRef } from 'react'

export default function Hero() {
  const titleRef = useRef(null)
  const bgRef = useRef(null)

  useEffect(() => {
    const onMove = (e) => {
      if (!bgRef.current) return
      const x = (e.clientX / window.innerWidth - 0.5) * 20
      const y = (e.clientY / window.innerHeight - 0.5) * 10
      bgRef.current.style.transform = `scale(1.1) translate(${x}px, ${y}px)`
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  useEffect(() => {
    if (!titleRef.current) return
    titleRef.current.style.opacity = 0
    titleRef.current.style.transform = 'translateY(60px)'
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        titleRef.current.style.transition = 'opacity 1.2s cubic-bezier(0.16,1,0.3,1), transform 1.2s cubic-bezier(0.16,1,0.3,1)'
        titleRef.current.style.opacity = 1
        titleRef.current.style.transform = 'translateY(0)'
      })
    })
  }, [])

  return (
    <section style={{
      position: 'relative', height: '100vh', overflow: 'hidden',
      display: 'flex', alignItems: 'flex-end',
    }}>
      {/* BG image with parallax */}
      <div ref={bgRef} style={{
        position: 'absolute', inset: 0,
        background: `linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.7) 100%),
          url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1800&q=80') center/cover no-repeat`,
        transition: 'transform 0.1s linear',
        willChange: 'transform',
        transform: 'scale(1.1)',
      }} />

      {/* Scanline overlay */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0) 0px, rgba(0,0,0,0) 3px, rgba(0,0,0,0.08) 3px, rgba(0,0,0,0.08) 4px)',
        zIndex: 2,
      }} />

      {/* Yellow accent line */}
      <div style={{
        position: 'absolute', left: 0, top: 0, bottom: 0,
        width: 4, background: '#FDE021', zIndex: 3,
      }} />

      {/* Content */}
      <div ref={titleRef} style={{
        position: 'relative', zIndex: 4,
        padding: '0 80px 100px',
        maxWidth: 900,
      }}>
        <div style={{
          fontSize: 11, fontWeight: 700, letterSpacing: '0.25em',
          color: '#FDE021', textTransform: 'uppercase', marginBottom: 24,
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{ width: 40, height: 1, background: '#FDE021' }} />
          Air Cargo — West Africa
        </div>

        <h1 style={{
          fontSize: 'clamp(48px, 7vw, 96px)',
          fontWeight: 900, lineHeight: 0.95,
          letterSpacing: '-0.03em',
          color: '#fff',
          marginBottom: 32,
        }}>
          In the sky,<br />
          we are your<br />
          <span style={{ color: '#FDE021', WebkitTextStroke: '0px' }}>most trusted</span><br />
          partner.
        </h1>

        <p style={{
          fontSize: 18, color: 'rgba(255,255,255,0.7)',
          maxWidth: 480, lineHeight: 1.6, marginBottom: 48,
          fontWeight: 300,
        }}>
          Seamless logistics, precise execution, and a network built for reliability — delivering your cargo across Africa, on time.
        </p>

        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <button style={{
            background: '#FDE021', color: '#000',
            padding: '16px 40px', fontWeight: 800,
            fontSize: 13, letterSpacing: '0.1em',
            textTransform: 'uppercase',
            transition: 'transform 0.2s, background 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
            Explore Cargo Solutions →
          </button>
          <button style={{
            background: 'transparent', color: '#fff',
            padding: '16px 40px', fontWeight: 600,
            fontSize: 13, letterSpacing: '0.1em',
            textTransform: 'uppercase',
            border: '1px solid rgba(255,255,255,0.3)',
            transition: 'border-color 0.2s, color 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = '#FDE021'; e.currentTarget.style.color = '#FDE021' }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; e.currentTarget.style.color = '#fff' }}>
            Track Shipment
          </button>
        </div>
      </div>

      {/* Stats bar */}
      <div style={{
        position: 'absolute', right: 0, bottom: 0, top: 0,
        width: 80, zIndex: 4,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        gap: 40,
      }}>
        {['30+', 'YRS', 'AOC'].map((s, i) => (
          <div key={i} style={{
            writingMode: 'vertical-rl', fontSize: 11, fontWeight: 700,
            color: i === 0 ? '#FDE021' : 'rgba(255,255,255,0.4)',
            letterSpacing: '0.2em', textTransform: 'uppercase',
          }}>{s}</div>
        ))}
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: 40, right: 100, zIndex: 4,
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Scroll</div>
        <div style={{
          width: 1, height: 60,
          background: 'linear-gradient(to bottom, rgba(255,255,255,0.4), transparent)',
        }} />
      </div>
    </section>
  )
}
