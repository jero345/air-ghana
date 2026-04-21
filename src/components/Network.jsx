import { useRef, useEffect } from 'react'

const partners = ['Lufthansa', 'Atlas Air', 'DHL', 'Brussels Airlines', 'Qantas', 'Qatar Airways']

export default function Network() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.opacity = 0
    el.style.transform = 'translateY(40px)'
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.style.transition = 'opacity 0.8s, transform 0.8s cubic-bezier(0.16,1,0.3,1)'
        el.style.opacity = 1
        el.style.transform = 'translateY(0)'
        obs.disconnect()
      }
    }, { threshold: 0.1 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <section style={{
      padding: '120px 60px',
      background: '#000',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Africa shape background */}
      <div style={{
        position: 'absolute', right: -80, top: '50%',
        transform: 'translateY(-50%)',
        width: '50vw', height: '80vh',
        background: 'radial-gradient(ellipse at 60% 50%, rgba(0,110,67,0.15) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Dot pattern */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(rgba(253,224,33,0.08) 1px, transparent 1px)',
        backgroundSize: '30px 30px',
      }} />

      <div ref={ref} style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          fontSize: 11, fontWeight: 700, letterSpacing: '0.25em',
          color: '#FDE021', textTransform: 'uppercase', marginBottom: 20,
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{ width: 40, height: 1, background: '#FDE021' }} />
          Global Network
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
          <div>
            <h2 style={{
              fontSize: 'clamp(36px, 5vw, 70px)', fontWeight: 900,
              color: '#fff', lineHeight: 0.95, letterSpacing: '-0.03em',
              marginBottom: 32,
            }}>
              Your cargo<br />
              arrives on time<br />
              <span style={{ color: '#FDE021' }}>anywhere</span><br />
              in Africa.
            </h2>
            <p style={{
              fontSize: 15, color: 'rgba(255,255,255,0.5)',
              lineHeight: 1.7, fontWeight: 300, maxWidth: 380, marginBottom: 48,
            }}>
              Seamless logistics, precise execution, and a network built for reliability — delivering your cargo across Africa, on time.
            </p>
            <button style={{
              background: '#FDE021', color: '#000',
              padding: '14px 36px', fontWeight: 800,
              fontSize: 12, letterSpacing: '0.1em',
              textTransform: 'uppercase',
              transition: 'transform 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
              Explore Network →
            </button>
          </div>

          <div>
            <div style={{
              fontSize: 13, color: 'rgba(255,255,255,0.4)',
              textTransform: 'uppercase', letterSpacing: '0.15em',
              fontWeight: 600, marginBottom: 24,
            }}>
              Air Ghana is proud to represent our GSSA partner airlines:
            </div>
            <div style={{
              display: 'grid', gridTemplateColumns: '1fr 1fr 1fr',
              gap: 2,
            }}>
              {partners.map((p, i) => (
                <div key={i} style={{
                  padding: '20px 16px',
                  background: '#0d0d0d',
                  fontSize: 12, fontWeight: 700,
                  color: 'rgba(255,255,255,0.5)',
                  letterSpacing: '0.08em', textTransform: 'uppercase',
                  border: '1px solid rgba(255,255,255,0.06)',
                  transition: 'color 0.2s, border-color 0.2s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = '#FDE021'
                  e.currentTarget.style.borderColor = 'rgba(253,224,33,0.3)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = 'rgba(255,255,255,0.5)'
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'
                }}>
                  {p}
                </div>
              ))}
            </div>

            {/* SITA info */}
            <div style={{
              marginTop: 32, padding: '24px',
              background: '#0d0d0d', border: '1px solid rgba(253,224,33,0.15)',
            }}>
              <div style={{ fontSize: 11, color: '#FDE021', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 12, fontWeight: 700 }}>
                Contact
              </div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', lineHeight: 1.8 }}>
                <div>SITA ADDR: ACCAGXH · ACCAPCV</div>
                <div>Tel: +233 302 774 007</div>
                <div>Tel: +233 302 775 228</div>
                <div>Fax: +233 302 773 144</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
