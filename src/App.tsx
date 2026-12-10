import { ArrowUpRight } from 'lucide-react'
import type { MouseEvent } from 'react'
import { resume } from './data/resume'
import { ResumeHeader } from './components/ResumeHeader'
import { Achievements, Education, Experience, Leadership, Projects, Reference, Skills } from './components/ResumeSections'

export function App() {
  function navigateToSection(event: MouseEvent<HTMLElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    const link = (event.target as HTMLElement).closest('a')
    if (!link) return
    const target = document.querySelector(link.hash)
    if (!target) return

    event.preventDefault()
    history.pushState(null, '', link.hash)
    target.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      block: 'start',
    })
  }

  return (
    <div className="page-shell mx-auto w-full px-5 pt-10 pb-8 sm:px-10 sm:pt-16 lg:px-12 lg:pt-20">
      <ResumeHeader />
      <nav className="section-nav print:hidden" aria-label="Portfolio sections" onClick={navigateToSection}>
        <a href="#experience">Experience</a>
        <a href="#education">Education</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#leadership">Leadership</a>
        <a href="#achievements">Achievements</a>
        <a href="#references">References</a>
      </nav>
      <main>
        <Experience />
        <Education />
        <Skills />
        <Projects />
        <Leadership />
        <Achievements />
        <Reference />
      </main>
      <footer className="muted mt-11 flex flex-wrap justify-between gap-3 border-t border-[var(--line)] pt-5 text-xs print:hidden">
        <p>© {new Date().getFullYear()} {resume.name}</p>
        <a className="inline-flex items-center gap-1 hover:underline" href={`mailto:${resume.email}`}>Get in touch <ArrowUpRight size={13} aria-hidden="true" /></a>
      </footer>
    </div>
  )
}
