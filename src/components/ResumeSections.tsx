import type { ReactNode } from 'react'
import { ArrowUpRight, Github } from 'lucide-react'
import { resume } from '../data/resume'

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="resume-section" aria-labelledby={id}>
      <h2 id={id} className="section-title">{title}</h2>
      {children}
    </section>
  )
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies and skills">
      {items.map(item => <li className="tag" key={item}>{item}</li>)}
    </ul>
  )
}

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="space-y-7">
        {resume.experience.map(job => (
          <article className="resume-entry" key={job.company}>
            <div className="entry-heading">
              <h3>{job.role}</h3><span className="metadata">{job.dates}</span>
            </div>
            <p className="mt-1 text-sm font-medium">{job.company}</p>
            <p className="metadata mt-1">{job.location}</p>
            <ul className="muted mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed">
              {job.highlights.map(item => <li key={item}>{item}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  )
}

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="space-y-3">
        {resume.projects.map(project => (
          <article className="project-card resume-entry" key={project.name}>
            <div className="flex items-start justify-between gap-3">
              <h3>{project.name}</h3>
              <div className="flex gap-2 print:hidden">
                {project.liveUrl && <a className="icon-button" href={project.liveUrl} aria-label={`Visit ${project.name}`}><ArrowUpRight size={16} /></a>}
                {project.repositoryUrl && <a className="icon-button" href={project.repositoryUrl} aria-label={`GitHub repository for ${project.name}`}><Github size={16} /></a>}
              </div>
            </div>
            <p className="muted mt-2 text-sm leading-relaxed">{project.description}</p>
            {project.tags.length > 0 && <div className="mt-3"><Tags items={project.tags} /></div>}
          </article>
        ))}
      </div>
    </Section>
  )
}

export function Education() {
  return (
    <Section id="education" title="Education">
      <div className="space-y-5">
        {resume.education.map(item => (
          <article className="resume-entry" key={item.program}>
            <div className="entry-heading">
              <h3>{item.program}</h3><span className="metadata">{item.dates}</span>
            </div>
            <p className="muted mt-1 text-sm leading-relaxed">{item.institution}</p>
            <p className="metadata mt-1">{item.location}</p>
            <p className="mt-2 text-sm">{item.detail}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}

export function Leadership() {
  return (
    <Section id="leadership" title="Leadership Experience">
      <div className="space-y-5">
        {resume.leadership.map(item => (
          <article className="resume-entry" key={item.role}>
            <h3>{item.role}</h3>
            <p className="mt-1 text-sm font-medium">{item.organization}</p>
            <p className="muted mt-2 text-sm leading-relaxed">{item.description}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3>{title}</h3>
      <ul className="muted mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed">
        {items.map(item => <li key={item}>{item}</li>)}
      </ul>
    </div>
  )
}

export function Skills() {
  return (
    <Section id="skills" title="Technical Skills">
      <div className="space-y-4">
        {resume.skills.map(group => (
          <div className="resume-entry" key={group.category}>
            <h3 className="mb-2 text-sm">{group.category}</h3>
            <Tags items={group.items} />
          </div>
        ))}
      </div>
      <div className="mt-6">
        <DetailList title="Certifications" items={resume.certifications} />
      </div>
    </Section>
  )
}

export function Achievements() {
  return (
    <Section id="achievements" title="Achievements">
      <ul className="muted list-disc space-y-1 pl-5 text-sm leading-relaxed">
        {resume.achievements.map(item => <li key={item}>{item}</li>)}
      </ul>
    </Section>
  )
}

export function Reference() {
  return (
    <Section id="references" title="References">
      <h3>{resume.reference.name}</h3>
      <p className="muted mt-1 text-sm leading-relaxed">{resume.reference.role}</p>
      <p className="muted text-sm leading-relaxed">{resume.reference.institution}</p>
      <a className="mt-1 inline-block text-sm underline" href={`mailto:${resume.reference.email}`}>{resume.reference.email}</a>
    </Section>
  )
}
