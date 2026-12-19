import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { NAV, SITE } from '../data/content'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    NAV.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav aria-label="Main" className="glass mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
        <a href="#top" className="text-sm font-semibold tracking-wide text-white">
          Sangram<span className="text-gradient"> Satpute</span>
        </a>
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} className={`rounded-lg px-3 py-1.5 text-sm transition ${active === n.id ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'}`}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <a href={SITE.resume} download className="btn btn-ghost hidden !py-2 lg:inline-flex">Resume</a>
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <motion.span style={{ scaleX }} className="absolute inset-x-5 -bottom-px h-px origin-left bg-gradient-to-r from-aurora-blue via-aurora-violet to-aurora-cyan" />
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="glass mx-auto mt-2 grid max-w-5xl gap-1 p-3 lg:hidden"
          >
            {NAV.map((n) => (
              <li key={n.id}><a onClick={() => setOpen(false)} href={`#${n.id}`} className="block rounded-lg px-3 py-2 text-slate-300 hover:bg-white/10">{n.label}</a></li>
            ))}
            <li><a href={SITE.resume} download className="block rounded-lg px-3 py-2 text-aurora-cyan">Download resume</a></li>
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
