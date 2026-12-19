import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useReducedMotion } from 'framer-motion'

export default function CursorGlow() {
  const dot = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce || !window.matchMedia('(pointer: fine)').matches) return
    const root = document.documentElement
    const xTo = gsap.quickTo(dot.current, 'x', { duration: 0.35, ease: 'power3' })
    const yTo = gsap.quickTo(dot.current, 'y', { duration: 0.35, ease: 'power3' })
    let raf = 0
    const move = (e) => {
      dot.current.style.opacity = 1
      xTo(e.clientX); yTo(e.clientY)
      if (raf) return
      raf = requestAnimationFrame(() => {
        root.style.setProperty('--mx', e.clientX + 'px')
        root.style.setProperty('--my', e.clientY + 'px')
        raf = 0
      })
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [reduce])

  return (
    <>
      <div className="spotlight" aria-hidden />
      <div ref={dot} className="cursor-dot" aria-hidden />
    </>
  )
}
