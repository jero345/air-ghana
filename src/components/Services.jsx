import { useRef, useEffect } from 'react'

const services = [
  {
    num: '01',
    title: 'Cargo Solutions',
    desc: 'From perishable goods to high-value shipments, end-to-end cargo handling supported by strong infrastructure and global partnerships.',
    color: '#FDE021',
  },
  {
    num: '02',
    title: 'Passenger Charter & VIP',
    desc: 'Complete package from service procurement to VIP handling at Kotoka International Airport, tailored to individual client requirements.',
    color: '#006E43',
  },
  {
    num: '03',
    title: 'Ground Handling',
    desc: 'Full ground handling at Kotoka International Airport — cargo acceptance, X-ray scanning, build-up & delivery to each aircraft.',
    color: '#fff',
  },
  {
    num: '04',
    title: 'Low Cost Passenger Airline',
    desc: 'Connecting West African cities with reliable, affordable air travel built on 30+ years of aviation expertise.',
    color: '#FDE021',
  },
  {
    num: '05',
    title: 'GAAC Office Rentals',
    desc: 'Premium office and operational space at the Ghana Airport Cargo Centre — the hub of West African air freight.',
    color: '#006E43',
  },
  {
    num: '06',
    title: 'GSA Services & Cargo Sales',
    desc: 'Representing leading international airlines as General Sales Agent with sustained freighter operations linking Ghana to Europe and beyond.',
    color: '#fff',
  },
]

function ServiceCard({ num, title, desc, color, index }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.opacity = 0
    el.style.transform = 'translateY(50px)'

    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          el.style.transition = 'opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1)'
          el.style.opacity = 1
          el.style.transform = 'translateY(0)'
        }, index * 80)
        obs.disconnect()
      }
    }, { threshold: 0.1 })

    obs.observe(el)
    return () => obs.disconnect()
  }, [index])

  return (
    <div ref={ref} style={{
      borderTop: `2px solid ${color}`,
      padding: '40px 32px',
      background: '#0a0a0a',
      position: 'relative',
      overflow: 'hidden',
      transition: 'transform 0.3s',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.background = '#111'
      e.currentTarget.style.transform = 'translateY(-4px)'
    }}
    onMouseLeave={e => {
      e.currentTarget.style.background = '#0a0a0a'
      e.currentTarget.style.transform = 'translateY(0)'
    }}>
      <div style={{
        fontSize: 72, fontWeight: 900, color: 'rgba(255,255,255,0.04)',
        position: 'absolute', top: -10, right: 20,
        lineHeight: 1, letterSpacing: '-0.05em',
        userSelect: 'none',
      }}>{num}</div>

      <div style={{
        fontSize: 11, fontWeight: 700, color, letterSpacing: '0.2em',
        textTransform: 'uppercase', marginBottom: 16,
      }}>{num}</div>

      <h3 style={{
        fontSize: 22, fontWeight: 800, color: '#fff',
        marginBottom: 16, lineHeight: 1.2,
      }}>{title}</h3>

      <p style={{
        fontSize: 14, color: 'rgba(255,255,255,0.5)',
        lineHeight: 1.7, fontWeight: 300,
      }}>{desc}</p>

      <div style={{
        marginTop: 28, display: 'flex', alignItems: 'center', gap: 8,
        fontSize: 12, fontWeight: 600, color,
        letterSpacing: '0.1em', textTransform: 'uppercase',
      }}>
        Learn more <span style={{ fontSize: 16 }}>→</span>
      </div>
    </div>
  )
}

export default function Services() {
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
    <section id="services" style={{
      padding: '120px 60px',
      background: '#050505',
    }}>
      <div ref={ref} style={{ marginBottom: 80 }}>
        <div style={{
          fontSize: 11, fontWeight: 700, letterSpacing: '0.25em',
          color: '#FDE021', textTransform: 'uppercase', marginBottom: 20,
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{ width: 40, height: 1, background: '#FDE021' }} />
          What We Do
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 24 }}>
          <h2 style={{
            fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 900,
            lineHeight: 0.95, letterSpacing: '-0.03em', color: '#fff',
            maxWidth: 500,
          }}>
            Reliable cargo<br />
            <span style={{ color: '#FDE021' }}>solutions</span>,<br />
            built for precision
          </h2>
          <p style={{
            fontSize: 15, color: 'rgba(255,255,255,0.5)', maxWidth: 360,
            lineHeight: 1.7, fontWeight: 300,
          }}>
            Air Ghana Cargo delivers a range of air freight services designed to move goods efficiently across regional and international routes.
          </p>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: 2,
      }}>
        {services.map((s, i) => (
          <ServiceCard key={s.num} {...s} index={i} />
        ))}
      </div>
    </section>
  )
}
