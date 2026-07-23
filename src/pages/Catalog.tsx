import { CaretDown, Funnel, X } from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import { categories, collections, filterProducts, products } from '../data'
import { useUi } from '../context'
import { useEscape, useLockBody, usePageMeta } from '../hooks'
import { ProductCard } from '../components/ProductCard'

const allMaterials = Array.from(new Set(products.flatMap((product) => product.materials))).sort()
const allColors = Array.from(new Set(products.flatMap((product) => product.colors))).sort()
const pageSize = 6

type FilterSelection = {
  categories: string[]
  materials: string[]
  colors: string[]
  collection: string | null
  priceMax: number
}

const emptyFilterSelection = (): FilterSelection => ({
  categories: [],
  materials: [],
  colors: [],
  collection: null,
  priceMax: 7000,
})

export function Catalog() {
  usePageMeta('Products', 'Explore FORME sofas, lounge chairs, tables and accessories.')
  const { t, tx } = useUi()
  const [params, setParams] = useSearchParams()
  const [mobileFilters, setMobileFilters] = useState(false)
  const catalogLayoutRef = useRef<HTMLDivElement>(null)
  const [minimumLayoutHeight, setMinimumLayoutHeight] = useState(0)
  useEscape(() => setMobileFilters(false), mobileFilters)
  useLockBody(mobileFilters, '.filter-sheet__body')

  const selectedCategories = params.getAll('category')
  const selectedMaterials = params.getAll('material')
  const selectedColors = params.getAll('color')
  const selectedCollection = params.get('collection')
  const priceMax = Number(params.get('max') || 7000)
  const page = Math.max(1, Number(params.get('page') || 1))

  const result = useMemo(() => filterProducts(products.filter((product) => !selectedCollection || product.collection === selectedCollection), {
    categories: selectedCategories,
    materials: selectedMaterials,
    colors: selectedColors,
    max: priceMax,
  }), [selectedCategories.join(','), selectedMaterials.join(','), selectedColors.join(','), selectedCollection, priceMax])

  const pageCount = Math.max(1, Math.ceil(result.length / pageSize))
  const visible = result.slice((Math.min(page, pageCount) - 1) * pageSize, Math.min(page, pageCount) * pageSize)

  const preserveDesktopLayoutHeight = () => {
    if (!window.matchMedia('(min-width: 1024px)').matches) return
    const height = catalogLayoutRef.current?.getBoundingClientRect().height ?? 0
    setMinimumLayoutHeight((current) => Math.max(current, Math.ceil(height)))
  }

  const updateParams = (next: URLSearchParams, replace = false) => {
    preserveDesktopLayoutHeight()
    setParams(next, { preventScrollReset: true, replace })
  }

  const toggle = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    const current = next.getAll(key)
    next.delete(key)
    const values = current.includes(value) ? current.filter((item) => item !== value) : [...current, value]
    values.forEach((item) => next.append(key, item))
    next.delete('page')
    updateParams(next)
  }

  const setCollection = (value: string) => {
    const next = new URLSearchParams(params)
    if (selectedCollection === value) next.delete('collection')
    else next.set('collection', value)
    next.delete('page')
    updateParams(next)
  }

  const clear = () => setParams({}, { preventScrollReset: true })
  const setPage = (nextPage: number) => {
    const next = new URLSearchParams(params)
    next.set('page', String(nextPage))
    updateParams(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const appliedSelection: FilterSelection = {
    categories: selectedCategories,
    materials: selectedMaterials,
    colors: selectedColors,
    collection: selectedCollection,
    priceMax,
  }

  const applyDesktopFilters = (selection: FilterSelection) => {
    const next = new URLSearchParams(params)
    ;['category', 'material', 'color', 'collection', 'max', 'page'].forEach((key) => next.delete(key))
    selection.categories.forEach((value) => next.append('category', value))
    selection.materials.forEach((value) => next.append('material', value))
    selection.colors.forEach((value) => next.append('color', value))
    if (selection.collection) next.set('collection', selection.collection)
    if (selection.priceMax < 7000) next.set('max', String(selection.priceMax))
    updateParams(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const mobileFilterPanel = <FilterPanel selectedCategories={selectedCategories} selectedMaterials={selectedMaterials} selectedColors={selectedColors} selectedCollection={selectedCollection} priceMax={priceMax} toggle={toggle} setCollection={setCollection} setPriceMax={(value) => { const next = new URLSearchParams(params); next.set('max', String(value)); next.delete('page'); updateParams(next, true) }} clear={clear} />

  return (
    <div className="catalog-page page-gutter page-top">
      <header className="catalog-header"><div><h1>{tx('Living room furniture')}</h1><p>{tx('Considered pieces for sitting, gathering and slowing down.')}</p></div><div className="catalog-header__meta"><span>{result.length} {t('results')}</span><button className="filter-trigger" aria-haspopup="dialog" aria-controls="catalog-mobile-filters" onClick={() => setMobileFilters(true)}><Funnel size={19} /> {t('filters')}</button></div></header>
      <div ref={catalogLayoutRef} className="catalog-layout" style={minimumLayoutHeight ? { minHeight: minimumLayoutHeight } : undefined}>
        <aside className="filter-sidebar" aria-label={t('filters')}><DesktopFilterPanel applied={appliedSelection} onApply={applyDesktopFilters} /></aside>
        <section className="catalog-results" aria-live="polite">
          <h2 className="sr-only">{t('products')}</h2>
          {visible.length ? <div className="catalog-grid">{visible.map((product, index) => <ProductCard key={product.slug} product={product} index={index} />)}</div> : <div className="empty-state"><h2>{t('noResults')}</h2><p>{tx('Try removing a material, color or price filter.')}</p><button className="button button--dark" onClick={clear}>{t('reset')}</button></div>}
          {pageCount > 1 && <nav className="pagination" aria-label={t('catalogPagination')}><button onClick={() => setPage(page - 1)} disabled={page <= 1}>{t('previous')}</button>{Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => <button key={number} className={number === page ? 'active' : ''} onClick={() => setPage(number)} aria-current={number === page ? 'page' : undefined}>{number}</button>)}<button onClick={() => setPage(page + 1)} disabled={page >= pageCount}>{t('next')}</button></nav>}
        </section>
      </div>
      <AnimatePresence>{mobileFilters && <motion.div className="bottom-sheet-scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><motion.aside id="catalog-mobile-filters" className="filter-sheet" role="dialog" aria-modal="true" aria-label={t('filters')} initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}><div className="filter-sheet__head"><h2>{t('filters')}</h2><button className="icon-button" onClick={() => setMobileFilters(false)} aria-label={t('close')}><X size={22} /></button></div><div className="filter-sheet__body">{mobileFilterPanel}</div><div className="filter-sheet__actions"><button className="button button--text" onClick={clear}>{t('clear')}</button><button className="button button--forest" onClick={() => setMobileFilters(false)}>{t('apply')} ({result.length})</button></div></motion.aside></motion.div>}</AnimatePresence>
    </div>
  )
}

function DesktopFilterPanel({ applied, onApply }: { applied: FilterSelection; onApply: (selection: FilterSelection) => void }) {
  const { t } = useUi()
  const [draft, setDraft] = useState<FilterSelection>(applied)

  useEffect(() => {
    setDraft(applied)
  }, [applied.categories.join(','), applied.materials.join(','), applied.colors.join(','), applied.collection, applied.priceMax])

  const toggle = (key: 'categories' | 'materials' | 'colors', value: string) => {
    setDraft((current) => ({
      ...current,
      [key]: current[key].includes(value)
        ? current[key].filter((item) => item !== value)
        : [...current[key], value],
    }))
  }

  return <FilterPanel
    selectedCategories={draft.categories}
    selectedMaterials={draft.materials}
    selectedColors={draft.colors}
    selectedCollection={draft.collection}
    priceMax={draft.priceMax}
    toggle={(key, value) => toggle(key === 'category' ? 'categories' : key === 'material' ? 'materials' : 'colors', value)}
    setCollection={(value) => setDraft((current) => ({ ...current, collection: current.collection === value ? null : value }))}
    setPriceMax={(value) => setDraft((current) => ({ ...current, priceMax: value }))}
    clear={() => setDraft(emptyFilterSelection())}
    showTopClear={false}
    showTopClearWhenCollapsed
    footer={<div className="filter-panel__actions">
      <button className="button filter-panel__clear-all" type="button" onClick={() => setDraft(emptyFilterSelection())}>{t('clear')}</button>
      <button className="button filter-panel__apply" type="button" onClick={() => onApply(draft)}>{t('applyShort')}</button>
    </div>}
  />
}

type FilterProps = {
  selectedCategories: string[]
  selectedMaterials: string[]
  selectedColors: string[]
  selectedCollection: string | null
  priceMax: number
  toggle: (key: string, value: string) => void
  setCollection: (value: string) => void
  setPriceMax: (value: number) => void
  clear: () => void
  showTopClear?: boolean
  showTopClearWhenCollapsed?: boolean
  footer?: ReactNode
}

function FilterPanel({ selectedCategories, selectedMaterials, selectedColors, selectedCollection, priceMax, toggle, setCollection, setPriceMax, clear, showTopClear = true, showTopClearWhenCollapsed = false, footer }: FilterProps) {
  const { t, tx } = useUi()
  const [isOpen, setIsOpen] = useState(true)
  const priceRangeId = useId()
  return <div className="filter-panel">
    <div className="filter-panel__top"><button className="filter-panel__toggle" type="button" onClick={() => setIsOpen((value) => !value)} aria-expanded={isOpen}><CaretDown className={`filter-chevron ${isOpen ? 'is-open' : ''}`} size={16} weight="bold" aria-hidden="true" /><span>{t('filters')}</span></button>{(showTopClear || (showTopClearWhenCollapsed && !isOpen)) && <button className="filter-panel__clear" type="button" onClick={clear}>{t('clear')}</button>}</div>
    <div className={`filter-panel__content ${isOpen ? 'is-open' : ''}`} aria-hidden={!isOpen}>
      <div className="filter-panel__content-inner">
        <FilterGroup title={t('category')} items={[...categories]} selected={selectedCategories} onToggle={(value) => toggle('category', value)} />
        <FilterGroup title={t('material')} items={allMaterials} selected={selectedMaterials} onToggle={(value) => toggle('material', value)} />
        <FilterGroup title={t('color')} items={allColors} selected={selectedColors} onToggle={(value) => toggle('color', value)} colors />
        <div className="filter-group"><h3>{t('price')}</h3><label className="range-label" htmlFor={priceRangeId}><span>€900</span><span>{t('upTo')} €{priceMax.toLocaleString('en-DE')}</span></label><input id={priceRangeId} type="range" min="900" max="7000" step="100" value={priceMax} onChange={(event) => setPriceMax(Number(event.target.value))} /></div>
        <div className="filter-group filter-group--collection"><h3>{t('collection')}</h3><div className="filter-options filter-options--chips">{collections.map((collection) => <button key={collection} type="button" className={selectedCollection === collection ? 'active' : ''} onClick={() => setCollection(collection)}>{tx(collection)}</button>)}</div></div>
        {footer}
      </div>
    </div>
  </div>
}

function FilterGroup({ title, items, selected, onToggle, colors = false }: { title: string; items: string[]; selected: string[]; onToggle: (value: string) => void; colors?: boolean }) {
  const { tx } = useUi()
  return <FilterDisclosure title={title} selectedCount={selected.length}><div className={colors ? 'color-options' : 'filter-options'}>{items.map((item) => <label key={item}><input type="checkbox" checked={selected.includes(item)} onChange={() => onToggle(item)} />{colors && <span className={`color-chip color-chip--${item.toLowerCase().replaceAll(' ', '-')}`} aria-hidden="true" />}<span>{colors ? item : tx(item)}</span></label>)}</div></FilterDisclosure>
}

function FilterDisclosure({ title, selectedCount = 0, children }: { title: string; selectedCount?: number; children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(true)
  const contentId = useId()

  return <section className="filter-group">
    <button className="filter-group__toggle" type="button" onClick={() => setIsOpen((value) => !value)} aria-expanded={isOpen} aria-controls={contentId}>
      <span>{title}</span>
      <span className="filter-group__meta">{selectedCount > 0 && <span className="filter-group__count">{selectedCount}</span>}<CaretDown className={`filter-chevron ${isOpen ? 'is-open' : ''}`} size={15} weight="bold" aria-hidden="true" /></span>
    </button>
    <div className={`filter-group__content ${isOpen ? 'is-open' : ''}`} id={contentId} aria-hidden={!isOpen}><div className="filter-group__content-inner">{children}</div></div>
  </section>
}
