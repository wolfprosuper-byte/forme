import { ArrowUpRight } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'
import { projects } from '../data'
import { usePageMeta } from '../hooks'
import { ImageReveal, Reveal } from '../components/Reveal'
import { useUi } from '../context'

export function Projects() {
  usePageMeta('Projects', 'Selected residential interiors furnished with FORME.')
  const { tx } = useUi()
  const [leadProject, ...moreProjects] = projects

  const renderProject = (project: (typeof projects)[number], isLead = false) => (
    <article className={`project-entry ${isLead ? 'project-entry--lead' : 'project-entry--card'}`} key={project.slug}>
      <ImageReveal className="project-entry__media">
        <Link to={`/projects/${project.slug}`} aria-label={`${tx('View project')}: ${project.name}`}>
          <img
            src={project.images[0]}
            alt={`${project.name}, ${project.location}`}
            loading={isLead ? 'eager' : 'lazy'}
            fetchPriority={isLead ? 'high' : 'auto'}
            sizes={isLead ? '(min-width: 1440px) 980px, (min-width: 768px) 65vw, 100vw' : '(min-width: 768px) 46vw, 100vw'}
          />
        </Link>
      </ImageReveal>
      <Reveal className="project-entry__copy">
        <div className="project-entry__meta"><span>{project.location}</span><span>{project.year}</span></div>
        <h2><Link to={`/projects/${project.slug}`}>{project.name}</Link></h2>
        <p>{tx(project.summary)}</p>
        <Link className="text-link" to={`/projects/${project.slug}`}>{tx('View project')} <ArrowUpRight size={18} /></Link>
      </Reveal>
    </article>
  )

  return (
    <div className="projects-page page-top page-gutter">
      <section className="projects-hero">
        <header className="editorial-header"><h1>{tx('Rooms in use.')}</h1><p>{tx('Residential projects shaped by material, proportion and the rhythms of everyday life.')}</p></header>
        {renderProject(leadProject, true)}
      </section>
      <div className="projects-list">
        {moreProjects.map((project) => renderProject(project))}
      </div>
    </div>
  )
}
