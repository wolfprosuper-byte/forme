import { ArrowDownRight, ArrowRight } from '@phosphor-icons/react'
import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { materials, products, projects } from '../data'
import { usePageMeta } from '../hooks'
import { useUi } from '../context'
import { ImageReveal, Reveal } from '../components/Reveal'
import { ProductCard } from '../components/ProductCard'

export function Home() {
  usePageMeta('Contemporary furniture', 'FORME creates considered furniture for contemporary living, designed in Berlin.')
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '15%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const { t, tx, openInquiry } = useUi()
  const featured = products.filter((product) => product.featured)

  return (
    <>
      <section className="hero" ref={heroRef}>
        <motion.img className="hero__image" src="/assets/hero.jpg" alt="FORME living room with sculptural furniture" style={{ y: imageY }} fetchPriority="high" />
        <div className="hero__scrim" />
        <motion.div className="hero__content" style={{ y: textY }}>
          <p className="eyebrow">{tx('New collection 2026')}</p>
          <h1>{tx('Objects that make')}<br />{tx('room for living.')}</h1>
          <p>{tx('Furniture with clear purpose, tactile materials and enduring comfort.')}</p>
          <Link className="button button--light" to="/collection">{tx('Explore the collection')}</Link>
        </motion.div>
      </section>

      <section className="intro-section page-gutter">
        <Reveal className="intro-copy"><p>{tx('FORME is a Berlin furniture studio focused on the relationship between objects, rooms and the people who inhabit them.')}</p></Reveal>
        <Link className="text-link" to="/about">{tx('Our approach')} <ArrowRight size={18} /></Link>
      </section>

      <section className="featured-section page-gutter">
        <div className="section-heading"><h2>{tx('Made for the everyday.')}</h2><Link className="text-link" to="/collection">{tx('View all products')} <ArrowRight size={18} /></Link></div>
        <div className="featured-grid">
          {featured.map((product, index) => <ProductCard key={product.slug} product={product} index={index} />)}
        </div>
      </section>

      <section className="collection-story">
        <ImageReveal className="collection-story__media" variant="soft"><img src="/assets/living-01.jpg" alt="Contour collection in a light-filled living room" loading="lazy" /></ImageReveal>
        <div className="collection-story__scrim" aria-hidden="true" />
        <Reveal className="collection-story__copy">
          <p className="eyebrow">{tx('The Contour collection')}</p>
          <h2>{tx('Soft forms.')}<br />{tx('Exact construction.')}</h2>
          <p>Contour brings generous upholstery into a precise architectural frame. Every piece is adaptable, repairable and made for long use.</p>
          <Link className="button button--light" to="/collection?collection=Contour">{tx('Discover Contour')}</Link>
        </Reveal>
      </section>

      <section className="material-preview page-gutter">
        <Reveal className="material-preview__lead"><h2>{tx('Materials you can feel before you see.')}</h2><p>{tx('Natural surfaces are selected for their character, durability and the way they change with time.')}</p><Link className="text-link" to="/materials">{tx('Explore materials')} <ArrowRight size={18} /></Link></Reveal>
        <div className="material-preview__swatches">
          {materials.slice(0, 6).map((material, index) => (
            <Reveal key={material.name} className={`material-swatch${index === 5 ? ' material-swatch--mobile-only' : ''}`} delay={index * 0.06}>
              <span style={{ backgroundColor: material.color, backgroundImage: material.texture ? `url(${material.texture})` : undefined }} />
              <div><h3>{material.name}</h3><p>{tx(material.family)}</p></div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="project-feature">
        <img src={projects[0].images[0]} alt="Tiergarten Residence project in Berlin" loading="lazy" />
        <div className="project-feature__scrim" />
        <Reveal className="project-feature__content"><p>{projects[0].name}</p><h2>{tx('A quiet framework for daily life.')}</h2><Link className="button button--light" to={`/projects/${projects[0].slug}`}>{tx('View the project')}</Link></Reveal>
      </section>

      <section className="home-categories page-gutter">
        <h2>{tx('Living room')}</h2>
        <div className="category-list">
          {['Sofas', 'Lounge chairs', 'Tables', 'Accessories'].map((category) => (
            <Link key={category} to={`/collection?category=${encodeURIComponent(category)}`}><span>{tx(category)}</span><ArrowDownRight size={30} /></Link>
          ))}
        </div>
      </section>

      <section className="consultation-strip page-gutter">
        <div><h2>{tx('Choose with confidence.')}</h2><p>{tx('Our team can help with dimensions, materials and combinations for your room.')}</p></div>
        <button className="button button--forest" onClick={() => openInquiry()}>{t('inquiry')}</button>
      </section>
    </>
  )
}
