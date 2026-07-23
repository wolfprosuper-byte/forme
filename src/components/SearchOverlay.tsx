import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, MagnifyingGlass, X } from '@phosphor-icons/react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { materials, products, projects } from '../data'
import { useUi } from '../context'
import { useEscape, useLockBody } from '../hooks'

type SearchItem = { title: string; type: string; path: string; text: string }

export function SearchOverlay() {
  const { searchOpen, setSearchOpen, t, tx } = useUi()
  const [query, setQuery] = useState('')
  useEscape(() => setSearchOpen(false), searchOpen)
  useLockBody(searchOpen, '.search-overlay')

  const items = useMemo<SearchItem[]>(() => [
    ...products.map((item) => ({ title: item.name, type: item.category, path: `/product/${item.slug}`, text: [item.collection, item.designer, ...item.materials].join(' ') })),
    ...projects.map((item) => ({ title: item.name, type: 'Project', path: `/projects/${item.slug}`, text: `${item.location} ${item.summary}` })),
    ...materials.map((item) => ({ title: item.name, type: item.family, path: '/materials', text: item.note })),
    { title: 'About FORME', type: 'Page', path: '/about', text: 'Berlin furniture studio design process' },
    { title: 'Contact and showroom', type: 'Page', path: '/contact', text: 'Berlin consultation showroom' },
  ], [])

  const results = query.trim().length < 2 ? [] : items.filter((item) => `${item.title} ${item.type} ${item.text}`.toLowerCase().includes(query.toLowerCase())).slice(0, 10)

  const close = () => {
    setSearchOpen(false)
    window.setTimeout(() => setQuery(''), 250)
  }

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div className="search-overlay" role="dialog" aria-modal="true" aria-label={t('search')} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="search-overlay__top">
            <Link to="/" className="wordmark wordmark--dark" onClick={close}>FORME</Link>
            <button className="icon-button" onClick={close} aria-label={t('close')}><X size={24} /></button>
          </div>
          <div className="search-overlay__body">
            <motion.div className="search-field" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.08 }}>
              <MagnifyingGlass size={28} aria-hidden="true" />
              <label htmlFor="global-search" className="sr-only">{t('search')}</label>
              <input id="global-search" autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder={tx('Search products, projects, materials')} autoComplete="off" />
            </motion.div>
            <div className="search-results" aria-live="polite">
              {query.trim().length < 2 && <p className="search-hint">{tx('Try a product, collection, designer or material.')}</p>}
              {query.trim().length >= 2 && results.length === 0 && <p className="search-hint">{t('noResults')}</p>}
              {results.map((item, index) => (
                <motion.div key={`${item.type}-${item.title}`} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.035 }}>
                  <Link to={item.path} className="search-result" onClick={close}>
                    <span className="search-result__type">{tx(item.type)}</span>
                    <span>{item.title}</span>
                    <ArrowRight size={20} aria-hidden="true" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
