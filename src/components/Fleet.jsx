import { useRef, useEffect, useState } from 'react'

const specs = [
  { label: 'Aircraft', value: 'Boeing 737-400F' },
  { label: 'Max Payload', value: '19,000 kg' },
  { label: 'Range', value: '4,600 km' },
  { label: 'Cargo Volume', value: '133 m³' },
  { label: 'Cruise Speed', value: '800 km/h' },
  { label: 'Configuration', value: 'Full Freighter' },
]

export default function Fleet() {
  const ref = useRef(null)
  const planeRef = useRef(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const el = ref.current
    const plane = planeRef.current
    if (!el || !plane) return

    el.style.opacity = 0
    plane.style.opacity = 0
    plane.style.transform = 'translateX(100px)'

    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.style.transition = 'opacity 0.8s'
        el.style.opacity = 1
        setTimeout(() => {
          plane.style.transition = 'opacity 1s, transform 1.4s cubic-bezier(0.16,1,0.3,1)'
          plane.style.opacity = 1
          plane.style.transform = 'translateX(0)'
        }, 300)
        obs.disconnect()
      }
    }, { threshold: 0.2 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const interval = setInterval(() => setActive(a => (a + 1) % specs.length), 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="our-fleet" style={{
      padding: '120px 60px',
      background: '#006E43',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Grid bg */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `
          linear-gradient(rgba(0,0,0,0.2) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,0,0,0.2) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
      }} />

      <div ref={ref} style={{
        position: 'relative', zIndex: 1,
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: 80, alignItems: 'center',
      }}>
        {/* Left */}
        <div>
          <div style={{
            fontSize: 11, fontWeight: 700, letterSpacing: '0.25em',
            color: '#FDE021', textTransform: 'uppercase', marginBottom: 20,
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <div style={{ width: 40, height: 1, background: '#FDE021' }} />
            Our Fleet
          </div>

          <h2 style={{
            fontSize: 'clamp(36px, 4vw, 60px)', fontWeight: 900,
            color: '#fff', lineHeight: 0.95, letterSpacing: '-0.03em',
            marginBottom: 24,
          }}>
            Expanding<br />our fleet with<br />
            <span style={{ color: '#FDE021' }}>Boeing 737-400</span><br />
            freighter
          </h2>

          <p style={{
            fontSize: 15, color: 'rgba(255,255,255,0.7)',
            lineHeight: 1.7, fontWeight: 300, maxWidth: 440,
            marginBottom: 48,
          }}>
            Configured for dedicated cargo use, our fleet enables controlled, consistent movement of goods across key West African routes, supporting trade flows and time-critical supply chains.
          </p>

          {/* Spec grid */}
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 2,
          }}>
            {specs.map((s, i) => (
              <div key={i} style={{
                padding: '20px 16px',
                background: active === i ? '#FDE021' : 'rgba(0,0,0,0.3)',
                transition: 'background 0.4s',
                cursor: 'pointer',
              }}
              onClick={() => setActive(i)}>
                <div style={{
                  fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em',
                  color: active === i ? '#000' : 'rgba(255,255,255,0.4)',
                  marginBottom: 6, fontWeight: 600,
                }}>{s.label}</div>
                <div style={{
                  fontSize: 16, fontWeight: 800,
                  color: active === i ? '#000' : '#fff',
                }}>{s.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — plane visual */}
        <div ref={planeRef} style={{ position: 'relative' }}>
          <div style={{
            width: '100%', aspectRatio: '16/9',
            background: `linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.1) 100%),
              url('https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=900&q=80') center/cover`,
            position: 'relative',
          }}>
            {/* Overlay label */}
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              background: 'rgba(0,0,0,0.7)', padding: '20px 24px',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <div>
                <div style={{ fontSize: 11, color: '#FDE021', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 4 }}>Active Aircraft</div>
                <div style={{ fontSize: 20, fontWeight: 800, color: '#fff' }}>Boeing 737-400F</div>
              </div>
              <div style={{
                width: 48, height: 48, border: '2px solid #FDE021',
                borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 20, color: '#FDE021',
              }}>✈</div>
            </div>
          </div>

          {/* Floating tag */}
          <div style={{
            position: 'absolute', top: -20, right: -20,
            background: '#FDE021', color: '#000',
            padding: '12px 20px', fontWeight: 800, fontSize: 12,
            letterSpacing: '0.1em', textTransform: 'uppercase',
          }}>
            Built for Regional<br />Precision
          </div>
        </div>
      </div>
    </section>
  )
}
