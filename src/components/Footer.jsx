export default function Footer() {
  return (
    <footer style={{
      background: '#000',
      borderTop: '1px solid rgba(255,255,255,0.07)',
    }}>
      {/* Big CTA */}
      <div style={{
        padding: '80px 60px',
        background: '#000',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexWrap: 'wrap', gap: 32,
        borderBottom: '1px solid rgba(255,255,255,0.07)',
      }}>
        <div>
          <div style={{
            fontSize: 11, fontWeight: 700, color: '#FDE021',
            letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 16,
          }}>Together, we go further</div>
          <h3 style={{
            fontSize: 'clamp(28px, 4vw, 52px)', fontWeight: 900,
            color: '#fff', lineHeight: 1, letterSpacing: '-0.03em',
          }}>
            Working with Air Ghana Cargo<br />
            has consistently delivered results.
          </h3>
        </div>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <button style={{
            background: '#FDE021', color: '#000',
            padding: '14px 32px', fontWeight: 800,
            fontSize: 12, letterSpacing: '0.1em',
            textTransform: 'uppercase',
            transition: 'transform 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
            Book Cargo →
          </button>
          <button style={{
            background: 'transparent', color: '#fff',
            padding: '14px 32px', fontWeight: 600,
            fontSize: 12, letterSpacing: '0.1em',
            textTransform: 'uppercase',
            border: '1px solid rgba(255,255,255,0.2)',
            transition: 'border-color 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.borderColor = '#FDE021'}
          onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'}>
            Request Charter
          </button>
        </div>
      </div>

      {/* Main footer */}
      <div style={{
        padding: '60px 60px 40px',
        display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr',
        gap: 48,
      }}>
        {/* Brand */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <div style={{
              width: 28, height: 28, background: '#FDE021',
              clipPath: 'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)',
            }} />
            <span style={{ fontWeight: 800, fontSize: 15, letterSpacing: '0.08em' }}>
              AIR <span style={{ color: '#FDE021' }}>GHANA</span>
            </span>
          </div>
          <p style={{
            fontSize: 13, color: 'rgba(255,255,255,0.4)',
            lineHeight: 1.7, fontWeight: 300, maxWidth: 260, marginBottom: 20,
          }}>
            Ghana Airport Cargo Centre<br />
            Accra International Airport<br />
            Accra, Ghana<br />
            P.O. Box KA9892
          </p>
          <a href="mailto:hello@airghana.com" style={{
            fontSize: 13, color: '#FDE021', fontWeight: 600,
          }}>hello@airghana.com</a>
        </div>

        {/* Links */}
        {[
          { title: 'Company', links: ['About Us', 'Our Fleet', 'Gallery', 'Careers'] },
          { title: 'Services', links: ['Cargo Solutions', 'Passenger Charter', 'Ground Handling', 'GAAC Rentals'] },
          { title: 'Connect', links: ['Contact Us', 'Book Cargo', 'Track Shipment', 'Request Charter'] },
        ].map((col) => (
          <div key={col.title}>
            <div style={{
              fontSize: 11, fontWeight: 700, color: '#FDE021',
              letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 24,
            }}>{col.title}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {col.links.map(l => (
                <a key={l} href="#" style={{
                  fontSize: 13, color: 'rgba(255,255,255,0.4)',
                  fontWeight: 400, transition: 'color 0.2s',
                }}
                onMouseEnter={e => e.target.style.color = '#fff'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.4)'}>{l}</a>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div style={{
        padding: '20px 60px',
        borderTop: '1px solid rgba(255,255,255,0.07)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexWrap: 'wrap', gap: 16,
      }}>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>
          © 2026 Air Ghana. All Rights Reserved.
        </div>
        <div style={{ display: 'flex', gap: 24 }}>
          {['Terms of Use', 'Privacy Policy', 'Cookie Policy'].map(l => (
            <a key={l} href="#" style={{
              fontSize: 12, color: 'rgba(255,255,255,0.3)', transition: 'color 0.2s',
            }}
            onMouseEnter={e => e.target.style.color = '#FDE021'}
            onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.3)'}>{l}</a>
          ))}
        </div>
      </div>
    </footer>
  )
}
