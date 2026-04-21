import { useRef, useEffect } from 'react'

const items = [
  'Cargo Solutions', '—', 'Boeing 737-400', '—',
  'Ground Handling', '—', 'Passenger Charter', '—',
  'GAAC Operator', '—', '30+ Years Aviation', '—',
  'West Africa Hub', '—', 'AOC Certified', '—',
]

export default function MarqueeStrip({ reverse = false, bg = '#FDE021', color = '#000' }) {
  const trackRef = useRef(null)
  const raf = useRef(null)
  const pos = useRef(0)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const speed = reverse ? 0.5 : -0.5

    const tick = () => {
      pos.current += speed
      const half = track.scrollWidth / 2
      if (pos.current <= -half) pos.current = 0
      if (pos.current >= 0 && reverse) pos.current = -half
      track.style.transform = `translateX(${pos.current}px)`
      raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [reverse])

  const full = [...items, ...items]

  return (
    <div style={{
      overflow: 'hidden', background: bg, padding: '14px 0',
      borderTop: `1px solid rgba(0,0,0,0.1)`,
    }}>
      <div ref={trackRef} style={{
        display: 'flex', whiteSpace: 'nowrap', willChange: 'transform',
      }}>
        {full.map((item, i) => (
          <span key={i} style={{
            fontSize: 12, fontWeight: 700, letterSpacing: '0.15em',
            textTransform: 'uppercase', color, padding: '0 24px',
            flexShrink: 0,
          }}>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
