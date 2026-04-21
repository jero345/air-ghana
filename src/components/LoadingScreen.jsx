import { useEffect, useRef, useState } from 'react'

export default function LoadingScreen({ onDone }) {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)
  const raf = useRef(null)
  const start = useRef(Date.now())

  useEffect(() => {
    const duration = 2200

    const tick = () => {
      const elapsed = Date.now() - start.current
      const p = Math.min((elapsed / duration) * 100, 100)
      setProgress(Math.round(p))
      if (p < 100) {
        raf.current = requestAnimationFrame(tick)
      } else {
        setTimeout(() => {
          setVisible(false)
          onDone?.()
        }, 400)
      }
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [onDone])

  if (!visible) return null

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 99999,
      background: '#000',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      transition: progress === 100 ? 'opacity 0.4s' : 'none',
      opacity: progress === 100 ? 0 : 1,
    }}>
      <div style={{
        fontSize: 11, fontWeight: 700, color: '#FDE021',
        letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: 48,
      }}>
        Air Ghana Cargo
      </div>

      <div style={{
        fontSize: 'clamp(60px, 10vw, 120px)', fontWeight: 900,
        color: '#fff', lineHeight: 1,
        letterSpacing: '-0.05em',
        fontVariantNumeric: 'tabular-nums',
        width: '3ch', textAlign: 'right',
      }}>
        {progress}
      </div>

      <div style={{
        width: 240, height: 1,
        background: 'rgba(255,255,255,0.1)',
        marginTop: 32, position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, bottom: 0,
          width: `${progress}%`,
          background: '#FDE021',
          transition: 'width 0.05s linear',
        }} />
      </div>

      <div style={{
        marginTop: 20, fontSize: 11,
        color: 'rgba(255,255,255,0.3)',
        letterSpacing: '0.15em', textTransform: 'uppercase',
      }}>
        Loading
      </div>
    </div>
  )
}
