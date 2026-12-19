import { Github, ExternalLink } from 'lucide-react'
import { PROJECTS, SITE } from '../data/content'
import { Reveal, SectionHeading, Tilt } from './ui'

function Art({ kind, id }) {
  const g = `g-${id}`
  return (
    <svg viewBox="0 0 400 200" className="h-full w-full" role="img" aria-label={`Illustration for the ${id} project`}>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4f8cff" /><stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <rect width="400" height="200" fill="#0a1020" />
      {kind === 'ops' && (
        <g>
          {[70, 110, 85, 140, 100, 155, 120].map((h, i) => (
            <rect key={i} x={30 + i * 34} y={175 - h} width="20" height={h} rx="5" fill={`url(#${g})`} opacity={0.35 + i * 0.09} />
          ))}
          <polyline points="40,120 74,90 108,105 142,60 176,80 210,45 244,62" fill="none" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="330" cy="95" r="42" fill="none" stroke="#1b2545" strokeWidth="10" />
          <circle cx="330" cy="95" r="42" fill="none" stroke="#22d3ee" strokeWidth="10" strokeLinecap="round" strokeDasharray="170 264" transform="rotate(-90 330 95)" />
          <circle cx="330" cy="95" r="4" fill="#22d3ee"><animate attributeName="opacity" values="1;.2;1" dur="2s" repeatCount="indefinite" /></circle>
        </g>
      )}
      {kind === 'shield' && (
        <g>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x="28" y={34 + i * 38} width="92" height="22" rx="6" fill="#131b36" stroke="#26335f" />
              <line x1="120" y1={45 + i * 38} x2="168" y2="100" stroke="#4f8cff" strokeOpacity=".5" strokeDasharray="4 4"><animate attributeName="stroke-dashoffset" from="0" to="-16" dur="1.4s" repeatCount="indefinite" /></line>
            </g>
          ))}
          <path d="M255 38 L318 60 V108 C318 142 292 162 255 176 C218 162 192 142 192 108 V60 Z" fill={`url(#${g})`} opacity=".9" />
          <path d="M228 106 l20 20 l36 -42" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="350" cy="52" r="7" fill="#ef4444" opacity=".85"><animate attributeName="r" values="7;10;7" dur="2s" repeatCount="indefinite" /></circle>
        </g>
      )}
      {kind === 'doc' && (
        <g>
          <rect x="60" y="22" width="130" height="160" rx="10" fill="#131b36" stroke="#26335f" />
          {[48, 66, 84, 102, 120, 138].map((y, i) => (
            <rect key={y} x="76" y={y} width={i % 3 === 2 ? 60 : 98} height="7" rx="3.5" fill={i === 2 || i === 4 ? '#22d3ee' : '#26335f'} opacity={i === 2 || i === 4 ? 0.9 : 1} />
          ))}
          <path d="M200 102 H238" stroke="#8b5cf6" strokeWidth="3" strokeDasharray="5 5" strokeLinecap="round"><animate attributeName="stroke-dashoffset" from="0" to="-20" dur="1.2s" repeatCount="indefinite" /></path>
          <path d="M236 94 l12 8 l-12 8" fill="none" stroke="#8b5cf6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="256" y="52" width="104" height="100" rx="12" fill={`url(#${g})`} opacity=".92" />
          {[72, 90, 108].map((y) => <rect key={y} x="272" y={y} width="72" height="7" rx="3.5" fill="#fff" opacity=".85" />)}
          <rect x="272" y="126" width="44" height="7" rx="3.5" fill="#fff" opacity=".5" />
        </g>
      )}
    </svg>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading kicker="Projects" title="Things I have built.">
          Three projects covering monitoring, finance with machine learning, and healthcare documents.
        </SectionHeading>
        <div className="grid gap-6 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.1}>
              <Tilt className="glass group flex h-full flex-col overflow-hidden transition-colors hover:border-aurora-blue/40" max={6}>
                <div className="aspect-[2/1] overflow-hidden border-b border-white/10">
                  <div className="h-full w-full transition duration-700 group-hover:scale-105"><Art kind={p.art} id={p.id} /></div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-2xl font-semibold text-white">{p.name}</h3>
                  <p className="mt-1 text-sm text-aurora-cyan">{p.tagline}</p>
                  <ul className="mt-5 space-y-2 text-sm text-slate-400">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-2"><span aria-hidden className="mt-2 h-1 w-3 shrink-0 rounded bg-aurora-violet" />{f}</li>
                    ))}
                  </ul>
                  <ul className="mt-5 flex flex-wrap gap-2">{p.stack.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
                  <div className="mt-auto flex flex-wrap gap-3 pt-6">
                    <a href={p.repo || SITE.github} target="_blank" rel="noreferrer" className="btn btn-ghost !py-2">
                      <Github size={16} /> {p.repo ? 'GitHub' : 'GitHub profile'}
                    </a>
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noreferrer" className="btn btn-primary !py-2"><ExternalLink size={16} /> Live Demo</a>
                    )}
                  </div>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
