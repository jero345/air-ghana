import { useRef, useEffect, useState } from 'react'

export default function Contact() {
  const ref = useRef(null)
  const [sent, setSent] = useState(false)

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
    <section id="contact" style={{
      padding: '120px 60px',
      background: '#006E43',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(circle at 80% 50%, rgba(253,224,33,0.08) 0%, transparent 60%)',
      }} />

      <div ref={ref} style={{
        position: 'relative', zIndex: 1,
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80,
        alignItems: 'start',
      }}>
        {/* Left */}
        <div>
          <div style={{
            fontSize: 11, fontWeight: 700, letterSpacing: '0.25em',
            color: '#FDE021', textTransform: 'uppercase', marginBottom: 20,
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <div style={{ width: 40, height: 1, background: '#FDE021' }} />
            Let's Talk
          </div>
          <h2 style={{
            fontSize: 'clamp(36px, 4vw, 60px)', fontWeight: 900,
            color: '#fff', lineHeight: 0.95, letterSpacing: '-0.03em',
            marginBottom: 32,
          }}>
            Need an Air<br />
            Freight Quote?
          </h2>
          <p style={{
            fontSize: 16, color: 'rgba(255,255,255,0.7)',
            lineHeight: 1.7, fontWeight: 300, maxWidth: 380, marginBottom: 48,
          }}>
            We can move your goods worldwide. Get in touch below for an instant quote.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              { label: 'Address', value: 'Ghana Airport Cargo Centre, Accra International Airport, P.O. Box KA9892' },
              { label: 'Phone', value: '+233 302 774 007 / +233 302 775 228' },
              { label: 'Email', value: 'hello@airghana.com' },
              { label: 'SITA', value: 'ACCAGXH · ACCAPCV' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                <div style={{
                  fontSize: 11, fontWeight: 700, color: '#FDE021',
                  textTransform: 'uppercase', letterSpacing: '0.1em',
                  minWidth: 60, paddingTop: 2,
                }}>{item.label}</div>
                <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)', lineHeight: 1.5 }}>{item.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — form */}
        <div style={{ background: 'rgba(0,0,0,0.3)', padding: 40 }}>
          {sent ? (
            <div style={{
              textAlign: 'center', padding: '60px 0',
              color: '#FDE021', fontSize: 24, fontWeight: 800,
            }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>✓</div>
              Message Sent!<br />
              <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', fontWeight: 400 }}>
                We'll get back to you shortly.
              </span>
            </div>
          ) : (
            <form onSubmit={e => { e.preventDefault(); setSent(true) }}>
              <div style={{
                fontSize: 18, fontWeight: 800, color: '#fff', marginBottom: 32,
              }}>Get a Quote</div>

              {[
                { label: 'Full Name', placeholder: 'Your full name', type: 'text' },
                { label: 'Email', placeholder: 'your@email.com', type: 'email' },
                { label: 'Company', placeholder: 'Your company', type: 'text' },
                { label: 'Origin / Destination', placeholder: 'e.g. Accra → London', type: 'text' },
              ].map((f, i) => (
                <div key={i} style={{ marginBottom: 20 }}>
                  <label style={{
                    display: 'block', fontSize: 11, fontWeight: 700,
                    color: 'rgba(255,255,255,0.5)', letterSpacing: '0.12em',
                    textTransform: 'uppercase', marginBottom: 8,
                  }}>{f.label}</label>
                  <input type={f.type} placeholder={f.placeholder} style={{
                    width: '100%', padding: '14px 16px',
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: '#fff', fontSize: 14,
                    outline: 'none', fontFamily: 'inherit',
                    transition: 'border-color 0.2s',
                  }}
                  onFocus={e => e.target.style.borderColor = '#FDE021'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
                </div>
              ))}

              <div style={{ marginBottom: 24 }}>
                <label style={{
                  display: 'block', fontSize: 11, fontWeight: 700,
                  color: 'rgba(255,255,255,0.5)', letterSpacing: '0.12em',
                  textTransform: 'uppercase', marginBottom: 8,
                }}>Message</label>
                <textarea placeholder="Describe your cargo requirements..." rows={4} style={{
                  width: '100%', padding: '14px 16px',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#fff', fontSize: 14,
                  outline: 'none', fontFamily: 'inherit',
                  resize: 'none', transition: 'border-color 0.2s',
                }}
                onFocus={e => e.target.style.borderColor = '#FDE021'}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
              </div>

              <button type="submit" style={{
                width: '100%', padding: '16px',
                background: '#FDE021', color: '#000',
                fontSize: 13, fontWeight: 800,
                letterSpacing: '0.1em', textTransform: 'uppercase',
                transition: 'background 0.2s, transform 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#fff' }}
              onMouseLeave={e => { e.currentTarget.style.background = '#FDE021' }}>
                Send Message →
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
