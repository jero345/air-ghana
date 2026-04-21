import { useRef, useEffect } from 'react'

const strengths = [
  {
    icon: '🌍',
    title: 'Global Partnerships',
    desc: 'Long-standing collaborations with leading international airlines, including sustained freighter operations linking Ghana to Europe and beyond.',
  },
  {
    icon: '📋',
    title: 'Recognised Operator',
    desc: 'Holder of a Ghana Airline Operating Certificate (AOC) and designated Ghana Cargo Airline status, with deep regulatory and technical expertise.',
  },
  {
    icon: '🥶',
    title: 'Export Enabler',
    desc: 'Strategic investor in cold-chain and perishable infrastructure, supporting high-value agricultural exports to global markets.',
  },
  {
    icon: '🏢',
    title: 'Infrastructure Leadership',
    desc: 'Lead investor in the Ghana Airport Cargo Centre (GACC), strengthening Accra\'s position as a regional logistics hub.',
  },
]

const stats = [
  { value: '30+', label: 'Years Aviation Experience' },
  { value: '100+', label: 'Routes Served' },
  { value: '24/7', label: 'Operations' },
  { value: 'AOC', label: 'Certified Operator' },
]

function useReveal(delay = 0) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.opacity = 0
    el.style.transform = 'translateY(40px)'
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          el.style.transition = 'opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)'
          el.style.opacity = 1
          el.style.transform = 'translateY(0)'
        }, delay)
        obs.disconnect()
      }
    }, { threshold: 0.1 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [delay])
  return ref
}

export default function About() {
  const headerRef = useReveal(0)
  const statsRef = useReveal(200)
  const gridRef = useReveal(400)

  return (
    <section id="about-us" style={{ background: '#0a0a0a', padding: '120px 60px' }}>
      <div ref={headerRef} style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80,
        alignItems: 'center', marginBottom: 100,
      }}>
        <div>
          <div style={{
            fontSize: 11, fontWeight: 700, letterSpacing: '0.25em',
            color: '#FDE021', textTransform: 'uppercase', marginBottom: 20,
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <div style={{ width: 40, height: 1, background: '#FDE021' }} />
            About Us
          </div>
          <h2 style={{
            fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 900,
            color: '#fff', lineHeight: 0.95, letterSpacing: '-0.03em',
          }}>
            Built on trust.<br />
            <span style={{ color: '#FDE021' }}>Moving</span><br />
            with purpose.
          </h2>
        </div>
        <div>
          <p style={{
            fontSize: 17, color: 'rgba(255,255,255,0.6)',
            lineHeight: 1.8, fontWeight: 300, marginBottom: 24,
          }}>
            Air Ghana Cargo is a Ghanaian air freight operator with over 30 years of aviation experience, delivering cargo with precision, consistency, and operational confidence.
          </p>
          <p style={{
            fontSize: 17, color: 'rgba(255,255,255,0.6)',
            lineHeight: 1.8, fontWeight: 300,
          }}>
            We connect businesses, support trade, and keep goods moving across key regional routes — ensuring every shipment is handled with care, control, and reliability.
          </p>
          <div style={{
            marginTop: 40, display: 'flex', alignItems: 'center', gap: 8,
            fontSize: 13, fontWeight: 700, color: '#FDE021',
            letterSpacing: '0.1em', textTransform: 'uppercase',
          }}>
            <span>Our Story</span><span style={{ fontSize: 18 }}>→</span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div ref={statsRef} style={{
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
        borderTop: '1px solid rgba(255,255,255,0.07)',
        borderLeft: '1px solid rgba(255,255,255,0.07)',
        marginBottom: 100,
      }}>
        {stats.map((s, i) => (
          <div key={i} style={{
            padding: '40px 32px',
            borderRight: '1px solid rgba(255,255,255,0.07)',
            borderBottom: '1px solid rgba(255,255,255,0.07)',
          }}>
            <div style={{
              fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 900,
              color: '#FDE021', letterSpacing: '-0.03em', lineHeight: 1,
              marginBottom: 8,
            }}>{s.value}</div>
            <div style={{
              fontSize: 12, color: 'rgba(255,255,255,0.4)',
              textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 600,
            }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Strengths grid */}
      <div ref={gridRef}>
        <div style={{
          fontSize: 11, fontWeight: 700, letterSpacing: '0.25em',
          color: '#FDE021', textTransform: 'uppercase', marginBottom: 48,
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{ width: 40, height: 1, background: '#FDE021' }} />
          Institutional Strengths
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 2,
        }}>
          {strengths.map((s, i) => (
            <div key={i} style={{
              padding: '40px 32px',
              background: '#111',
              borderBottom: '2px solid transparent',
              transition: 'border-color 0.3s, background 0.3s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderBottomColor = '#FDE021'
              e.currentTarget.style.background = '#161616'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderBottomColor = 'transparent'
              e.currentTarget.style.background = '#111'
            }}>
              <div style={{ fontSize: 32, marginBottom: 20 }}>{s.icon}</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 12 }}>{s.title}</h3>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, fontWeight: 300 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
