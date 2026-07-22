import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from '@phosphor-icons/react'
import { materials } from '../data'
import { usePageMeta } from '../hooks'
import { Reveal } from '../components/Reveal'
import { useUi } from '../context'

const families = ['All', 'Wood', 'Textile', 'Leather', 'Metal', 'Stone'] as const

export function Materials() {
  usePageMeta('Materials', 'Explore the woods, textiles, leather, metal and stone used by FORME.')
  const [family, setFamily] = useState<(typeof families)[number]>('All')
  const { tx } = useUi()
  const visible = useMemo(() => family === 'All' ? materials : materials.filter((material) => material.family === family), [family])
  return (
    <div className="materials-page page-top page-gutter">
      <header className="editorial-header"><h1>{tx('Materials with a future.')}</h1><p>{tx('Chosen for tactility, resilience and the character they develop through use.')}</p></header>
      <nav className="material-tabs" aria-label={tx('Material families')}>{families.map((item) => <button key={item} className={family === item ? 'active' : ''} onClick={() => setFamily(item)}>{tx(item)}</button>)}</nav>
      <section className="material-library" aria-live="polite">{visible.map((material, index) => <Reveal className="material-card" key={material.name} delay={index * 0.04}><div className="material-card__sample" style={{ backgroundColor: material.color, backgroundImage: material.texture ? `url(${material.texture})` : undefined }} /><div><span>{tx(material.family)}</span><h2>{material.name}</h2><p>{tx(material.note)}</p><Link className="text-link" to={`/collection?material=${encodeURIComponent(material.name.replace('European ', '').replace('Black ', '').replace('Forest ', '').replace('Oat ', '').replace('Aniline ', '').replace('Powder-coated ', '').replace('Honed ', '').replace('Basalt ', ''))}`}>{tx('Compatible pieces')} <ArrowRight size={17} /></Link></div></Reveal>)}</section>
      <section className="material-care"><img src="/assets/detail-02.jpg" alt="Close view of tactile furniture materials" loading="lazy" /><Reveal><h2>{tx('Made to be maintained.')}</h2><p>{tx('We provide care guidance, replacement upholstery and refinishing support so each piece can remain in use for years.')}</p><Link className="button button--dark" to="/contact">{tx('Ask about care')}</Link></Reveal></section>
    </div>
  )
}
