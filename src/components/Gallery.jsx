import { useRef, useEffect, useState } from 'react'

const images = [
  'https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?w=800&q=80',
  'https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=800&q=80',
  'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80',
  'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&q=80',
  'https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?w=800&q=80',
  'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80',
]

export default function Gallery() {
  const ref = useRef(null)
  const [hovered, setHovered] = useState(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.opacity = 0
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.style.transition = 'opacity 0.8s'
        el.style.opacity = 1
        obs.disconnect()
      }
    }, { threshold: 0.1 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="gallery" style={{
      padding: '120px 60px',
      background: '#0a0a0a',
    }}>
      <div style={{ marginBottom: 60 }}>
        <div style={{
          fontSize: 11, fontWeight: 700, letterSpacing: '0.25em',
          color: '#FDE021', textTransform: 'uppercase', marginBottom: 20,
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{ width: 40, height: 1, background: '#FDE021' }} />
          Gallery
        </div>
        <h2 style={{
          fontSize: 'clamp(36px, 4vw, 56px)', fontWeight: 900,
          color: '#fff', lineHeight: 1, letterSpacing: '-0.03em',
        }}>
          Go with Confidence.<br />
          <span style={{ color: '#FDE021' }}>Go with Air Ghana.</span>
        </h2>
      </div>

      <div ref={ref} style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gridTemplateRows: 'repeat(2, 280px)',
        gap: 4,
      }}>
        {images.map((src, i) => (
          <div key={i} style={{
            position: 'relative', overflow: 'hidden',
            gridColumn: i === 0 ? 'span 2' : 'span 1',
            gridRow: i === 3 ? 'span 2' : 'span 1',
            cursor: 'pointer',
          }}
          onMouseEnter={() => setHovered(i)}
          onMouseLeave={() => setHovered(null)}>
            <div style={{
              position: 'absolute', inset: 0,
              backgroundImage: `url('${src}')`,
              backgroundSize: 'cover', backgroundPosition: 'center',
              transition: 'transform 0.6s cubic-bezier(0.16,1,0.3,1)',
              transform: hovered === i ? 'scale(1.06)' : 'scale(1)',
            }} />
            <div style={{
              position: 'absolute', inset: 0,
              background: hovered === i ? 'rgba(0,0,0,0.3)' : 'rgba(0,0,0,0.1)',
              transition: 'background 0.4s',
            }} />
            {hovered === i && (
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                padding: '16px 20px',
                background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              }}>
                <span style={{ fontSize: 12, color: '#FDE021', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  Air Ghana Operations
                </span>
                <span style={{ color: '#FDE021', fontSize: 18 }}>→</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
