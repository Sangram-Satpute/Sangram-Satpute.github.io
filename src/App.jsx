import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Preloader from './components/Preloader'
import CursorGlow from './components/CursorGlow'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { About, Skills } from './components/AboutSkills'
import Projects from './components/Projects'
import { Experience, Education, Certifications } from './components/Journey'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [ready, setReady] = useState(false)
  return (
    <>
      <AnimatePresence>{!ready && <Preloader onDone={() => setReady(true)} />}</AnimatePresence>
      <CursorGlow />
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
        <div className="aurora-blob animate-drift -left-40 -top-40 h-[34rem] w-[34rem] bg-aurora-blue/40" />
        <div className="aurora-blob animate-drift -right-32 top-1/3 h-[30rem] w-[30rem] bg-aurora-violet/35" style={{ animationDelay: '-6s' }} />
        <div className="aurora-blob animate-drift -bottom-48 left-1/4 h-[28rem] w-[28rem] bg-aurora-cyan/20" style={{ animationDelay: '-12s' }} />
      </div>
      <Navbar />
      <main className="relative z-10">
        <Hero ready={ready} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
