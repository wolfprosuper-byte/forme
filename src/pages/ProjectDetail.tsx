import { ArrowLeft } from '@phosphor-icons/react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { getProduct, getProject } from '../data'
import { usePageMeta } from '../hooks'
import { ProductCard } from '../components/ProductCard'
import { Reveal } from '../components/Reveal'
import { useUi } from '../context'

export function ProjectDetail() {
  const { slug } = useParams()
  const project = getProject(slug)
  if (!project) return <Navigate to="/projects" replace />
  return <ProjectPage project={project} />
}

function ProjectPage({ project }: { project: NonNullable<ReturnType<typeof getProject>> }) {
  usePageMeta(project.name, project.summary)
  const { tx } = useUi()
  const usedProducts = project.products.map((slug) => getProduct(slug)).filter(Boolean)
  return (
    <div className="project-detail-page page-top">
      <div className="project-back page-gutter"><Link to="/projects"><ArrowLeft size={18} /> {tx('All projects')}</Link></div>
      <header className="project-detail-header page-gutter"><div><p>{project.location}</p><h1>{project.name}</h1></div><span>{project.year}</span></header>
      <img className="project-detail-hero" src={project.images[0]} alt={`${project.name} main living space`} />
      <section className="project-narrative page-gutter"><Reveal><h2>{tx(project.summary)}</h2><p>{tx(project.description)}</p></Reveal><dl><div><dt>Location</dt><dd>{project.location}</dd></div><div><dt>Type</dt><dd>{tx('Residential interior')}</dd></div><div><dt>Scope</dt><dd>{tx('Furniture and material direction')}</dd></div></dl></section>
      <section className="project-gallery page-gutter">{project.images.slice(1).map((image, index) => <img key={image} src={image} alt={`${project.name} detail ${index + 1}`} loading="lazy" />)}</section>
      <section className="project-products page-gutter"><h2>{tx('Furniture in this project')}</h2><div className="catalog-grid">{usedProducts.map((product, index) => product && <ProductCard key={product.slug} product={product} index={index} />)}</div></section>
    </div>
  )
}
