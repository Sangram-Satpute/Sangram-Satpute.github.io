import { Code2, Layout, Server, Database, Wrench, Sparkles } from 'lucide-react'
import { ABOUT, FACTS, SKILLS } from '../data/content'
import { Reveal, SectionHeading, Tilt } from './ui'

export function About() {
  return (
    <section id="about" className="relative px-5 py-24">
      <div className="mx-auto grid max-w-5xl items-center gap-14 md:grid-cols-[320px_1fr]">
        <Reveal>
          <Tilt className="glass overflow-hidden p-2" max={6}>
            <picture>
              <source srcSet="/images/sangram.webp" type="image/webp" />
              <img src="/images/sangram.jpg" width="640" height="854" loading="lazy" decoding="async"
                alt="Portrait of Sangram Kailas Satpute, Information Technology engineering student and software developer"
                className="aspect-[3/4] w-full rounded-xl object-cover object-top" />
            </picture>
          </Tilt>
        </Reveal>
        <div>
          <SectionHeading kicker="About me" title="Engineer by training, builder by habit." />
          <Reveal delay={0.05} className="space-y-4 text-lg leading-relaxed text-slate-400">
            {ABOUT.map((p) => <p key={p}>{p}</p>)}
          </Reveal>
          <Reveal delay={0.1} className="mt-8 grid gap-3 sm:grid-cols-3">
            {FACTS.map((f) => (
              <div key={f.label} className="glass p-4">
                <p className="text-xl font-semibold text-white">{f.value}</p>
                <p className="mt-1 text-sm text-slate-400">{f.label}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

const ICONS = { code: Code2, layout: Layout, server: Server, database: Database, wrench: Wrench, sparkles: Sparkles }

export function Skills() {
  return (
    <section id="skills" className="relative px-5 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading kicker="Technical skills" title="The toolkit I build with.">
          Grouped by what each tool does in a real project.
        </SectionHeading>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((g, i) => {
            const Icon = ICONS[g.icon]
            return (
              <Reveal key={g.title} delay={(i % 3) * 0.08}>
                <Tilt className="glass group h-full p-6 transition-colors hover:border-aurora-violet/40" max={5}>
                  <div className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-aurora-blue/25 to-aurora-violet/25 p-2.5 text-aurora-cyan transition group-hover:scale-110">
                    <Icon size={20} />
                  </div>
                  <h3 className="mb-3 text-lg font-semibold text-white">{g.title}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {g.items.map((s) => <li key={s} className="chip">{s}</li>)}
                  </ul>
                </Tilt>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
