import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    let mx = 0, my = 0
    let rx = 0, ry = 0
    let raf

    const move = (e) => {
      mx = e.clientX
      my = e.clientY
      if (dot.current) {
        dot.current.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`
      }
    }

    const tick = () => {
      rx += (mx - rx) * 0.12
      ry += (my - ry) * 0.12
      if (ring.current) {
        ring.current.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`
      }
      raf = requestAnimationFrame(tick)
    }

    const enter = () => {
      if (ring.current) ring.current.classList.add('hover')
      if (dot.current) dot.current.classList.add('hover')
    }
    const leave = () => {
      if (ring.current) ring.current.classList.remove('hover')
      if (dot.current) dot.current.classList.remove('hover')
    }

    document.addEventListener('mousemove', move)
    document.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('mouseenter', enter)
      el.addEventListener('mouseleave', leave)
    })

    raf = requestAnimationFrame(tick)

    const obs = new MutationObserver(() => {
      document.querySelectorAll('a, button').forEach(el => {
        el.addEventListener('mouseenter', enter)
        el.addEventListener('mouseleave', leave)
      })
    })
    obs.observe(document.body, { childList: true, subtree: true })

    return () => {
      document.removeEventListener('mousemove', move)
      cancelAnimationFrame(raf)
      obs.disconnect()
    }
  }, [])

  return (
    <>
      <div ref={ring} style={{
        position: 'fixed', top: 0, left: 0, width: 40, height: 40,
        border: '2px solid #FDE021', borderRadius: '50%',
        pointerEvents: 'none', zIndex: 99999,
        transition: 'width 0.3s, height 0.3s, border-color 0.3s, background 0.3s',
        mixBlendMode: 'difference',
      }} className="cursor-ring" />
      <div ref={dot} style={{
        position: 'fixed', top: 0, left: 0, width: 6, height: 6,
        background: '#FDE021', borderRadius: '50%',
        pointerEvents: 'none', zIndex: 99999,
      }} className="cursor-dot" />
      <style>{`
        .cursor-ring.hover { width: 60px; height: 60px; border-color: #FDE021; background: rgba(253,224,33,0.1); }
        .cursor-dot.hover { opacity: 0; }
      `}</style>
    </>
  )
}
