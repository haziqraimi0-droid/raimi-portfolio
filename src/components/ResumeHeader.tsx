import { useState } from 'react'
import { flushSync } from 'react-dom'
import { ArrowUpRight, Check, Download, Github, Linkedin, Mail, MapPin, Moon, Sun } from 'lucide-react'
import { resume } from '../data/resume'

export function ResumeHeader() {
  const [dark, setDark] = useState(() => localStorage.getItem('raimi-theme') === 'dark')
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle')

  function toggleTheme(event: React.MouseEvent<HTMLButtonElement>) {
    const next = !dark
    const applyTheme = () => {
      flushSync(() => setDark(next))
      localStorage.setItem('raimi-theme', next ? 'dark' : 'light')
      document.documentElement.dataset.theme = next ? 'dark' : 'light'
    }
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!document.startViewTransition || reducedMotion) {
      applyTheme()
      return
    }

    const rect = event.currentTarget.getBoundingClientRect()
    const x = rect.left + rect.width / 2
    const y = rect.top + rect.height / 2
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    const transition = document.startViewTransition(applyTheme)
    transition.ready.then(() => {
      document.documentElement.animate(
        [
          { clipPath: `circle(0px at ${x}px ${y}px)`, filter: 'brightness(1.3)' },
          { clipPath: `circle(${radius * 0.3}px at ${x}px ${y}px)`, filter: 'brightness(1.12)', offset: 0.3 },
          { clipPath: `circle(${radius}px at ${x}px ${y}px)`, filter: 'brightness(1)' },
        ],
        { duration: 1050, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', pseudoElement: '::view-transition-new(root)' },
      )
      document.documentElement.animate(
        [{ filter: 'brightness(1)', transform: 'scale(1)' }, { filter: 'brightness(0.75)', transform: 'scale(0.985)' }],
        { duration: 1050, easing: 'ease-out', fill: 'forwards', pseudoElement: '::view-transition-old(root)' },
      )
    }).catch(() => {})
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(resume.email)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('failed')
    }
  }

  return (
    <header className="resume-header">
      <div className="mb-6 flex items-center justify-between gap-4 print:mb-3">
        <p className="metadata flex items-center gap-2"><MapPin size={15} aria-hidden="true" />{resume.location}</p>
        <button type="button" className="icon-button theme-toggle print:hidden" onClick={toggleTheme} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
          <span key={dark ? 'sun' : 'moon'} className="theme-icon">{dark ? <Sun size={17} /> : <Moon size={17} />}</span>
        </button>
      </div>
      <h1 className="text-[clamp(2.15rem,7vw,3.6rem)] leading-[1.1] font-semibold tracking-[-0.02em] lg:text-[4rem]">
        {resume.nameLines[0]}<br />{resume.nameLines[1]}
      </h1>
      <p className="mt-4 text-base font-medium sm:text-lg">{resume.headline}</p>
      <p className="muted mt-5 text-base leading-relaxed">{resume.bio}</p>
      <div className="mt-7 flex flex-wrap gap-2.5 print:hidden">
        <button className="action" type="button" onClick={copyEmail}>
          {copyStatus === 'copied' ? <Check size={15} /> : <Mail size={15} />}
          {copyStatus === 'copied' ? 'Email copied' : 'Copy email'}
        </button>
        {resume.github && <a className="action" href={resume.github}><Github size={15} />GitHub<ArrowUpRight size={13} /></a>}
        <a className="action" href={resume.linkedin}><Linkedin size={15} />LinkedIn<ArrowUpRight size={13} /></a>
        <button className="action action-primary" type="button" onClick={() => window.print()}><Download size={15} />Download / Print</button>
      </div>
      <p className="sr-only" role="status">{copyStatus === 'copied' && 'Email address copied to clipboard.'}</p>
      {copyStatus === 'failed' && <p className="mt-3 text-sm print:hidden" role="status">Copy failed. Email <a className="underline" href={`mailto:${resume.email}`}>{resume.email}</a>.</p>}
      <p className="mt-3 hidden text-sm print:block">{resume.email} · {resume.phone}<br />{resume.linkedin}</p>
    </header>
  )
}
