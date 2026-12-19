import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

export default function Preloader({ onDone }) {
  const reduce = useReducedMotion()
  const [n, setN] = useState(0)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const total = reduce ? 250 : 1500
    const start = performance.now()
    let raf
    const tick = (t) => {
      const p = Math.min((t - start) / total, 1)
      setN(Math.round(p * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else setTimeout(onDone, 150)
    }
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); document.body.style.overflow = '' }
  }, [onDone, reduce])

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-night-950"
      exit={{ y: '-100%' }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      role="status"
      aria-label="Loading portfolio"
    >
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-gradient text-6xl font-bold tracking-tight">
        SS
      </motion.div>
      <div className="mt-8 h-px w-56 overflow-hidden bg-white/10">
        <div className="h-full bg-gradient-to-r from-aurora-blue via-aurora-violet to-aurora-cyan" style={{ width: `${n}%` }} />
      </div>
      <p className="mt-4 font-mono text-xs tabular-nums text-slate-500">{n}%</p>
    </motion.div>
  )
}
