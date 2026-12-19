import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowRight, Download, Github, Linkedin, Mail, Coffee, Code2, Database, Cloud } from 'lucide-react'
import gsap from 'gsap'
import { SITE, TITLES } from '../data/content'
import { useTyping } from '../hooks/useTyping'

const HeroScene = lazy(() => import('./HeroScene'))

const line1 = 'Building Intelligent Solutions.'.split(' ')
const line2 = 'Engineering the Future.'.split(' ')
const word = {
  hidden: { opacity: 0, y: '110%' },
  show: (i) => ({ opacity: 1, y: 0, transition: { delay: 0.1 + i * 0.07, duration: 0.8, ease: [0.22, 1, 0.36, 1] } }),
}

const floaters = [
  { Icon: Coffee, label: 'Java', cls: 'left-[4%] top-[22%]', d: '0s' },
  { Icon: Code2, label: 'Python', cls: 'right-[8%] top-[18%]', d: '-2s' },
  { Icon: Database, label: 'SQL', cls: 'left-[10%] bottom-[16%]', d: '-4s' },
  { Icon: Cloud, label: 'Cloud', cls: 'right-[12%] bottom-[20%]', d: '-1s' },
]

export default function Hero({ ready }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { margin: '100px' })
  const [sceneOn, setSceneOn] = useState(false)
  const title = useTyping(TITLES, { enabled: ready && !reduce })

  useEffect(() => {
    const t = setTimeout(() => setSceneOn(true), 600)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (reduce) return
    const ctx = gsap.context(() => {
      gsap.to('.hero-parallax', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('.hero-content', { yPercent: -8, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'center top', end: 'bottom top', scrub: true } })
    }, ref)
    return () => ctx.revert()
  }, [reduce])

  const state = ready || reduce ? 'show' : 'hidden'

  return (
    <section id="top" ref={ref} className="relative flex min-h-screen items-center overflow-hidden px-5 pb-20 pt-32">
      <div className="hero-parallax absolute inset-0 -z-0" aria-hidden>
        {sceneOn && !reduce && (
          <Suspense fallback={null}>
            <HeroScene active={inView} />
          </Suspense>
        )}
      </div>
      {floaters.map(({ Icon, label, cls, d }) => (
        <div key={label} aria-hidden className={`glass absolute hidden items-center gap-2 px-3 py-2 text-xs text-slate-300 animate-float md:flex ${cls}`} style={{ animationDelay: d }}>
          <Icon size={15} className="text-aurora-cyan" />{label}
        </div>
      ))}

      <div className="hero-content relative z-10 mx-auto w-full max-w-5xl">
        <h1>
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: ready || reduce ? 1 : 0 }} transition={{ duration: 0.8 }} className="mb-6 block text-sm font-medium uppercase tracking-[0.28em] text-aurora-cyan sm:text-base">
            {SITE.name}
          </motion.span>
          <span className="block text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl">
            <span className="block overflow-hidden pb-2">
              {line1.map((w, i) => (
                <motion.span key={w + i} custom={i} variants={word} initial="hidden" animate={state} className="mr-[0.25em] inline-block">{w}</motion.span>
              ))}
            </span>
            <span className="text-gradient block overflow-hidden pb-3">
              {line2.map((w, i) => (
                <motion.span key={w + i} custom={i + 4} variants={word} initial="hidden" animate={state} className="mr-[0.25em] inline-block">{w}</motion.span>
              ))}
            </span>
          </span>
        </h1>

        <motion.p initial={{ opacity: 0, y: 12 }} animate={state === 'show' ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.9, duration: 0.7 }} className="mt-4 h-9 text-xl text-slate-300 sm:text-2xl" aria-live="off">
          <span className="text-slate-500">I am a </span>
          <span className="font-medium text-white">{title}</span>
          <span className="ml-0.5 inline-block h-6 w-0.5 translate-y-1 bg-aurora-cyan animate-blink" aria-hidden />
        </motion.p>

        <motion.p initial={{ opacity: 0, y: 12 }} animate={state === 'show' ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1.05, duration: 0.7 }} className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">
          Final-year IT student building full stack and AI-based web apps with Python, Java, Django, React and Node.js. I turn real-world problems into reliable, user-focused software.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={state === 'show' ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1.2, duration: 0.7 }} className="mt-9 flex flex-wrap items-center gap-3">
          <a href="#projects" className="btn btn-primary">View My Projects <ArrowRight size={16} /></a>
          <a href={SITE.resume} download className="btn btn-ghost"><Download size={16} /> Download Resume</a>
          <a href="#contact" className="btn btn-ghost"><Mail size={16} /> Contact Me</a>
          <span className="mx-2 hidden h-6 w-px bg-white/15 sm:block" />
          <a href={SITE.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="rounded-lg p-2 text-slate-400 transition hover:text-white"><Github size={22} /></a>
          {SITE.linkedin && <a href={SITE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="rounded-lg p-2 text-slate-400 transition hover:text-white"><Linkedin size={22} /></a>}
        </motion.div>
      </div>
    </section>
  )
}
