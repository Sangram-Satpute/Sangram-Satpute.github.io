import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import gsap from 'gsap'
import { ArrowUpRight, Award, Clock, GraduationCap, MessageSquare, Puzzle, Rocket, Users } from 'lucide-react'
import { ACHIEVEMENTS, CERTS, EDUCATION, INTERNSHIP, SITE } from '../data/content'
import { Reveal, SectionHeading, Tilt } from './ui'

const OUT = { users: Users, puzzle: Puzzle, rocket: Rocket, message: MessageSquare, clock: Clock }

export function Experience() {
  return (
    <section id="experience" className="relative px-5 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading kicker="Internship experience" title="Learning on real projects." />
        <Reveal>
          <div className="glass p-6 sm:p-9">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-2xl font-semibold text-white">{INTERNSHIP.role}</h3>
                <p className="mt-1 text-aurora-cyan">{INTERNSHIP.org}</p>
              </div>
              <span className="chip">{INTERNSHIP.period}</span>
            </div>
            <ul className="mt-6 space-y-3 text-slate-400">
              {INTERNSHIP.work.map((w) => (
                <li key={w} className="flex gap-3"><span aria-hidden className="mt-2.5 h-1 w-3 shrink-0 rounded bg-aurora-violet" />{w}</li>
              ))}
            </ul>
            <h4 className="mb-3 mt-8 text-sm font-medium text-slate-300">What I took away</h4>
            <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {INTERNSHIP.outcomes.map((o) => {
                const Icon = OUT[o.icon]
                return (
                  <li key={o.label} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 text-sm text-slate-300">
                    <Icon size={16} className="shrink-0 text-aurora-cyan" />{o.label}
                  </li>
                )
              })}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={SITE.repos.experience} target="_blank" rel="noreferrer" className="btn btn-ghost !py-2">Experience documents <ArrowUpRight size={16} /></a>
              <a href={SITE.repos.eduskills} target="_blank" rel="noreferrer" className="btn btn-ghost !py-2">EduSkills internship work <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Education() {
  const wrap = useRef(null)
  const line = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) return
    const ctx = gsap.context(() => {
      gsap.fromTo(line.current, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: wrap.current, start: 'top 70%', end: 'bottom 70%', scrub: true } })
    }, wrap)
    return () => ctx.revert()
  }, [reduce])

  return (
    <section id="education" className="relative px-5 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading kicker="Education" title="Academic foundation." />
        <div ref={wrap} className="relative ml-3 pl-8 sm:ml-6 sm:pl-12">
          <div aria-hidden className="absolute bottom-2 left-0 top-2 w-px bg-white/10" />
          <div ref={line} aria-hidden className="absolute bottom-2 left-0 top-2 w-px origin-top bg-gradient-to-b from-aurora-blue via-aurora-violet to-aurora-cyan" />
          <ol className="space-y-6">
            {EDUCATION.map((e, i) => (
              <li key={e.title} className="relative">
                <span aria-hidden className="absolute -left-[37px] top-6 grid h-4 w-4 place-items-center rounded-full border border-aurora-violet bg-night-950 sm:-left-[53px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-aurora-cyan" />
                </span>
                <Reveal>
                  <div className="glass p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
                        {i === 0 && <GraduationCap size={20} className="text-aurora-cyan" />}{e.title}
                      </h3>
                      <span className="chip">{e.when}</span>
                    </div>
                    <p className="mt-1 text-slate-400">{e.place}</p>
                    <p className="mt-2 text-sm font-medium text-aurora-cyan">{e.note}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export function Certifications() {
  return (
    <section id="certifications" className="relative px-5 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading kicker="Certifications" title="Verified learning.">
          Technorbit certificates are stored in my GitHub repository.
        </SectionHeading>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CERTS.map((c, i) => {
            const href = c.link ? SITE.repos[c.link] : null
            const body = (
              <Tilt className="glass h-full p-5 transition-colors hover:border-aurora-cyan/40" max={7}>
                <Award size={20} className="mb-3 text-aurora-violet" />
                <h3 className="font-semibold text-white">{c.name}</h3>
                <p className="mt-1 flex items-center gap-1 text-sm text-slate-400">{c.by}{href && <ArrowUpRight size={14} className="text-aurora-cyan" />}</p>
              </Tilt>
            )
            return (
              <Reveal key={c.name} delay={(i % 4) * 0.06}>
                {href ? <a href={href} target="_blank" rel="noreferrer" className="block h-full" aria-label={`${c.name}, ${c.by}, opens certificates on GitHub`}>{body}</a> : body}
              </Reveal>
            )
          })}
        </div>
        <Reveal className="mt-10">
          <h3 className="mb-3 text-sm font-medium text-slate-300">Achievements</h3>
          <ul className="flex flex-wrap gap-3">{ACHIEVEMENTS.map((a) => <li key={a} className="chip !py-2 !text-sm">{a}</li>)}</ul>
        </Reveal>
      </div>
    </section>
  )
}
