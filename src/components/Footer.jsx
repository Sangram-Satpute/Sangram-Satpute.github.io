import { Github, Linkedin } from 'lucide-react'
import { SITE } from '../data/content'

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 px-5 py-8">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 text-sm text-slate-500">
        <p>© {new Date().getFullYear()} {SITE.name}. Built with React, Tailwind, Framer Motion and GSAP.</p>
        <div className="flex gap-4">
          <a href={SITE.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-white"><Github size={18} /></a>
          {SITE.linkedin && <a href={SITE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-white"><Linkedin size={18} /></a>}
        </div>
      </div>
    </footer>
  )
}
