import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'

export function Reveal({ children, className = '', delay = 0, y = 24 }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Tilt({ children, className = '', max = 8 }) {
  const reduce = useReducedMotion()
  const x = useMotionValue(0.5)
  const y = useMotionValue(0.5)
  const rx = useSpring(useTransform(y, [0, 1], [max, -max]), { stiffness: 160, damping: 18 })
  const ry = useSpring(useTransform(x, [0, 1], [-max, max]), { stiffness: 160, damping: 18 })
  const glare = useTransform([x, y], ([px, py]) => `radial-gradient(420px circle at ${px * 100}% ${py * 100}%, rgba(139,170,255,.16), transparent 60%)`)
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left) / r.width)
    y.set((e.clientY - r.top) / r.height)
  }
  const leave = () => { x.set(0.5); y.set(0.5) }
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={`relative ${className}`}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      onPointerMove={move}
      onPointerLeave={leave}
    >
      {children}
      <motion.div aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit]" style={{ background: glare }} />
    </motion.div>
  )
}

export function SectionHeading({ kicker, title, children }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="mb-3 text-sm font-medium text-aurora-cyan">{kicker}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">{title}</h2>
      {children && <p className="mt-4 text-lg text-slate-400">{children}</p>}
    </Reveal>
  )
}
