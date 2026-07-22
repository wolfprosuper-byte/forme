import { ArrowUpRight } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'
import { projects } from '../data'
import { usePageMeta } from '../hooks'
import { ImageReveal, Reveal } from '../components/Reveal'
import { useUi } from '../context'

export function Projects() {
  usePageMeta('Projects', 'Selected residential interiors furnished with FORME.')
  const { tx } = useUi()
  return (
    <div className="projects-page page-top page-gutter">
      <header className="editorial-header"><h1>{tx('Rooms in use.')}</h1><p>{tx('Residential projects shaped by material, proportion and the rhythms of everyday life.')}</p></header>
      <div className="projects-list">
        {projects.map((project, index) => (
          <article className={`project-row project-row--${index + 1}`} key={project.slug}>
            <ImageReveal className="project-row__media"><Link to={`/projects/${project.slug}`}><img src={project.images[0]} alt={`${project.name}, ${project.location}`} loading={index === 0 ? 'eager' : 'lazy'} /></Link></ImageReveal>
            <Reveal className="project-row__copy"><div><span>{project.location}</span><span>{project.year}</span></div><h2>{project.name}</h2><p>{tx(project.summary)}</p><Link className="text-link" to={`/projects/${project.slug}`}>{tx('View project')} <ArrowUpRight size={18} /></Link></Reveal>
          </article>
        ))}
      </div>
    </div>
  )
}
