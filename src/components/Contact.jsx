import { useState } from 'react'
import { Github, Linkedin, Mail, MapPin, Send } from 'lucide-react'
import { SITE } from '../data/content'
import { Reveal, SectionHeading } from './ui'

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (v.message.trim().length < 10) e.message = 'Please write at least 10 characters.'
  return e
}

export default function Contact() {
  const [v, setV] = useState({ name: '', email: '', message: '' })
  const [err, setErr] = useState({})
  const [status, setStatus] = useState('idle')
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value })

  async function submit(ev) {
    ev.preventDefault()
    const e = validate(v)
    setErr(e)
    if (Object.keys(e).length) return
    if (!ENDPOINT) {
      const body = `${v.message}\n\nFrom: ${v.name} (${v.email})`
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent('Portfolio enquiry from ' + v.name)}&body=${encodeURIComponent(body)}`
      setStatus('mailto')
      return
    }
    setStatus('sending')
    try {
      const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(v) })
      if (!r.ok) throw new Error()
      setStatus('sent'); setV({ name: '', email: '', message: '' })
    } catch { setStatus('error') }
  }

  const field = (k, label, props = {}) => (
    <div>
      <label htmlFor={k} className="mb-1.5 block text-sm text-slate-300">{label}</label>
      {k === 'message'
        ? <textarea id={k} rows={5} value={v[k]} onChange={set(k)} aria-invalid={!!err[k]} aria-describedby={err[k] ? `${k}-e` : undefined} className="w-full resize-y rounded-xl border border-white/10 bg-night-900/80 px-4 py-3 text-white outline-none transition focus:border-aurora-cyan" {...props} />
        : <input id={k} value={v[k]} onChange={set(k)} aria-invalid={!!err[k]} aria-describedby={err[k] ? `${k}-e` : undefined} className="w-full rounded-xl border border-white/10 bg-night-900/80 px-4 py-3 text-white outline-none transition focus:border-aurora-cyan" {...props} />}
      {err[k] && <p id={`${k}-e`} className="mt-1 text-sm text-rose-400">{err[k]}</p>}
    </div>
  )

  return (
    <section id="contact" className="relative px-5 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading kicker="Contact" title="Let us build something together.">
          I am open to Software Engineer roles. Send a message and I will reply by email.
        </SectionHeading>
        <div className="grid gap-8 md:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <ul className="glass space-y-5 p-6">
              <li className="flex items-center gap-4"><Mail className="text-aurora-cyan" size={20} /><a className="hover:text-white" href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              <li className="flex items-center gap-4"><Github className="text-aurora-cyan" size={20} /><a className="hover:text-white" href={SITE.github} target="_blank" rel="noreferrer">github.com/Sangram-Satpute</a></li>
              {SITE.linkedin && <li className="flex items-center gap-4"><Linkedin className="text-aurora-cyan" size={20} /><a className="hover:text-white" href={SITE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>}
              <li className="flex items-center gap-4"><MapPin className="text-aurora-cyan" size={20} /><span>{SITE.location}</span></li>
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <form onSubmit={submit} noValidate className="glass space-y-5 p-6">
              {field('name', 'Name', { autoComplete: 'name' })}
              {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
              {field('message', 'Message')}
              <button className="btn btn-primary" disabled={status === 'sending'}><Send size={16} />{status === 'sending' ? 'Sending…' : 'Send message'}</button>
              <p role="status" className="min-h-[1.5rem] text-sm">
                {status === 'sent' && <span className="text-emerald-400">Message sent. Thank you, I will reply soon.</span>}
                {status === 'mailto' && <span className="text-slate-400">Your email app should open with the message ready to send.</span>}
                {status === 'error' && <span className="text-rose-400">Could not send. Please email me directly at {SITE.email}.</span>}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
