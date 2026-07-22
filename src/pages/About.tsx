import { Link } from 'react-router-dom'
import { ArrowRight } from '@phosphor-icons/react'
import { usePageMeta } from '../hooks'
import { ImageReveal, Reveal } from '../components/Reveal'
import { useUi } from '../context'

export function About() {
  usePageMeta('About', 'FORME is an independent furniture studio based in Berlin.')
  const { tx } = useUi()
  return (
    <div className="about-page page-top">
      <header className="about-hero page-gutter"><h1>{tx('Useful objects.')}<br />{tx('Lasting presence.')}</h1><p>{tx('FORME is an independent furniture studio based in Berlin. We design clear, adaptable pieces for contemporary homes.')}</p></header>
      <ImageReveal className="about-hero-image"><img src="/assets/living-02.jpg" alt="FORME furniture arranged in a contemporary interior" /></ImageReveal>
      <section className="about-manifesto page-gutter"><Reveal><h2>{tx('We begin with the room, not the object.')}</h2><p>{tx('Proportion, movement and daily habits guide every design. The result is furniture that feels distinct without asking for constant attention.')}</p></Reveal><div className="principles"><article><h3>{tx('Purpose')}</h3><p>{tx('Every detail should improve how a piece is used, maintained or understood.')}</p></article><article><h3>{tx('Material')}</h3><p>{tx('We choose honest surfaces that age with character and can be renewed.')}</p></article><article><h3>{tx('Continuity')}</h3><p>{tx('Components are designed for repair, replacement and long service.')}</p></article></div></section>
      <section className="studio-story"><img src="/assets/detail-01.jpg" alt="Timber furniture detail in the FORME studio" loading="lazy" /><Reveal><p className="eyebrow">{tx('Berlin studio')}</p><h2>{tx('Designed through conversation.')}</h2><p>{tx('Our small team works with furniture makers, textile mills and stone specialists across Europe. Close collaboration keeps decisions clear from first sketch to final piece.')}</p><Link className="text-link" to="/contact">{tx('Visit the studio')} <ArrowRight size={18} /></Link></Reveal></section>
      <section className="about-quote page-gutter"><blockquote>“{tx('A good object should become more familiar, not less interesting.')}”</blockquote><p>{tx('FORME design principle')}</p></section>
    </div>
  )
}
