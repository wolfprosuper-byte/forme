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

  const renderProject = (project: (typeof projects)[number], index: number, isLead = false) => (
    <article className={`${isLead ? 'project-lead' : 'project-row'} project-row--${index + 1}`} key={project.slug}>
      <ImageReveal className="project-row__media">
        <Link to={`/projects/${project.slug}`} aria-label={`${tx('View project')}: ${project.name}`}>
          <img
            src={project.images[0]}
            alt={`${project.name}, ${project.location}`}
            loading={isLead ? 'eager' : 'lazy'}
            fetchPriority={isLead ? 'high' : 'auto'}
          />
        </Link>
      </ImageReveal>
      <Reveal className="project-row__copy">
        <div><span>{project.location}</span><span>{project.year}</span></div>
        <h2>{project.name}</h2>
        <p>{tx(project.summary)}</p>
        <Link className="text-link" to={`/projects/${project.slug}`}>{tx('View project')} <ArrowUpRight size={18} /></Link>
      </Reveal>
    </article>
  )

  return (
    <div className="projects-page page-top page-gutter">
      <section className="projects-hero">
        <header className="editorial-header"><h1>{tx('Rooms in use.')}</h1><p>{tx('Residential projects shaped by material, proportion and the rhythms of everyday life.')}</p></header>
        {renderProject(leadProject, 0, true)}
      </section>
      <div className="projects-list">
        {moreProjects.map((project, index) => renderProject(project, index + 1))}
      </div>
    </div>
  )
}
