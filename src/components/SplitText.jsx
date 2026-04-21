import { useEffect, useRef } from 'react'

export default function SplitText({ text, style = {}, delay = 0 }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.querySelectorAll('span').forEach((s, i) => {
          setTimeout(() => {
            s.style.transform = 'translateY(0)'
            s.style.opacity = '1'
          }, delay + i * 40)
        })
        obs.disconnect()
      }
    }, { threshold: 0.1 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [delay])

  return (
    <span ref={ref} style={{ display: 'inline-block', overflow: 'hidden', ...style }}>
      {text.split('').map((char, i) => (
        <span key={i} style={{
          display: 'inline-block',
          transform: 'translateY(100%)',
          opacity: 0,
          transition: 'transform 0.5s cubic-bezier(0.16,1,0.3,1), opacity 0.5s',
        }}>
          {char === ' ' ? ' ' : char}
        </span>
      ))}
    </span>
  )
}
