import { CaretDown, Funnel, X } from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import { useId, useMemo, useRef, useState, type ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import { categories, collections, filterProducts, products } from '../data'
import { useUi } from '../context'
import { useEscape, useLockBody, usePageMeta } from '../hooks'
import { ProductCard } from '../components/ProductCard'

const allMaterials = Array.from(new Set(products.flatMap((product) => product.materials))).sort()
const allColors = Array.from(new Set(products.flatMap((product) => product.colors))).sort()
const pageSize = 6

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

  const filters = <FilterPanel selectedCategories={selectedCategories} selectedMaterials={selectedMaterials} selectedColors={selectedColors} selectedCollection={selectedCollection} priceMax={priceMax} toggle={toggle} setCollection={setCollection} setPriceMax={(value) => { const next = new URLSearchParams(params); next.set('max', String(value)); next.delete('page'); updateParams(next, true) }} clear={clear} />

  return (
    <div className="catalog-page page-gutter page-top">
      <header className="catalog-header"><div><h1>{tx('Living room furniture')}</h1><p>{tx('Considered pieces for sitting, gathering and slowing down.')}</p></div><div className="catalog-header__meta"><span>{result.length} {t('results')}</span><button className="filter-trigger" aria-haspopup="dialog" aria-controls="catalog-mobile-filters" onClick={() => setMobileFilters(true)}><Funnel size={19} /> {t('filters')}</button></div></header>
      <div ref={catalogLayoutRef} className="catalog-layout" style={minimumLayoutHeight ? { minHeight: minimumLayoutHeight } : undefined}>
        <aside className="filter-sidebar" aria-label={t('filters')}>{filters}</aside>
        <section className="catalog-results" aria-live="polite">
          <h2 className="sr-only">{t('products')}</h2>
          {visible.length ? <div className="catalog-grid">{visible.map((product, index) => <ProductCard key={product.slug} product={product} index={index} />)}</div> : <div className="empty-state"><h2>{t('noResults')}</h2><p>{tx('Try removing a material, color or price filter.')}</p><button className="button button--dark" onClick={clear}>{t('reset')}</button></div>}
          {pageCount > 1 && <nav className="pagination" aria-label={t('catalogPagination')}><button onClick={() => setPage(page - 1)} disabled={page <= 1}>{t('previous')}</button>{Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => <button key={number} className={number === page ? 'active' : ''} onClick={() => setPage(number)} aria-current={number === page ? 'page' : undefined}>{number}</button>)}<button onClick={() => setPage(page + 1)} disabled={page >= pageCount}>{t('next')}</button></n…8349 tokens truncated… }
.project-detail-header { padding-top: 26px; padding-bottom: 42px; display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; }
.project-detail-header p { margin-bottom: 12px; color: var(--muted); font-family: 'Geist Mono Variable', monospace; font-size: .69rem; }
.project-detail-header h1 { max-width: 900px; font-size: clamp(3rem, 9vw, 7.2rem); line-height: .9; }
.project-detail-header > span { color: var(--muted); font-family: 'Geist Mono Variable', monospace; font-size: .75rem; }
.project-detail-hero { height: 76vh; object-fit: cover; }
.project-narrative { padding-top: 90px; padding-bottom: 100px; display: grid; gap: 56px; }
.project-narrative h2 { max-width: 820px; font-size: clamp(2.4rem, 6vw, 5.2rem); line-height: 1; }
.project-narrative > div p { max-width: 620px; margin-top: 25px; color: var(--muted); }
.project-narrative dl { margin: 0; display: grid; gap: 20px; }
.project-narrative dl > div { padding-top: 14px; border-top: 1px solid var(--line); }
.project-narrative dt { color: var(--muted); font-size: .68rem; }
.project-narrative dd { margin: 5px 0 0; font-size: .78rem; }
.project-gallery { display: grid; gap: 18px; }
.project-gallery img { aspect-ratio: 4 / 5; object-fit: cover; }
.project-products { padding-top: 110px; padding-bottom: 120px; }
.project-products > h2 { margin-bottom: 34px; font-size: clamp(2.2rem, 6vw, 4.4rem); }

.material-tabs { margin-bottom: 50px; display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; }
.material-tabs button { min-height: 44px; padding: 0 16px; flex: 0 0 auto; border: 1px solid var(--line); background: transparent; cursor: pointer; }
.material-tabs button.active { color: var(--white); background: var(--forest); border-color: var(--forest); }
.material-library { display: grid; grid-template-columns: repeat(2, 1fr); gap: 50px 12px; }
.material-card__sample { aspect-ratio: 1; border: 1px solid rgba(22,27,24,.08); background-position: center; background-repeat: repeat; background-size: cover; }
.material-card > div:last-child { padding-top: 16px; }
.material-card span { color: var(--muted); font-family: 'Geist Mono Variable', monospace; font-size: .65rem; }
.material-card h2 { margin: 9px 0; font-size: 1.2rem; }
.material-card p { color: var(--muted); font-size: .76rem; }
.material-card .text-link { margin-top: 14px; font-size: .72rem; }
.material-care { margin: 110px 0; display: grid; background: var(--paper-2); }
.material-care img { height: 58vh; object-fit: cover; }
.material-care > div { padding: 52px 18px 62px; display: flex; flex-direction: column; align-items: flex-start; justify-content: center; }
.material-care h2 { font-size: clamp(2.6rem, 7vw, 5rem); }
.material-care p { max-width: 460px; margin: 22px 0 28px; color: var(--muted); }

.about-hero { padding-bottom: 70px; }
.about-hero h1 { max-width: 1000px; }
.about-hero-image { height: 76vh; }
.about-hero-image img { height: 100%; object-fit: cover; }
.about-manifesto { padding-top: 100px; padding-bottom: 110px; }
.about-manifesto > div:first-child h2 { max-width: 940px; font-size: clamp(2.7rem, 7vw, 5.8rem); line-height: .98; }
.about-manifesto > div:first-child p { max-width: 600px; margin-top: 26px; color: var(--muted); }
.principles { margin-top: 80px; display: grid; gap: 38px; }
.principles article { padding-top: 18px; border-top: 1px solid var(--line); }
.principles h3 { margin-bottom: 10px; font-size: 1rem; }
.principles p { color: var(--muted); font-size: .82rem; }
.studio-story { display: grid; background: var(--paper-2); }
.studio-story img { height: 65vh; object-fit: cover; }
.studio-story > div { padding: 64px 18px 74px; display: flex; flex-direction: column; align-items: flex-start; justify-content: center; }
.studio-story h2 { margin: 22px 0; font-size: clamp(2.7rem, 7vw, 5.6rem); line-height: .96; }
.studio-story > div > p:not(.eyebrow) { color: var(--muted); }
.studio-story .text-link { margin-top: 24px; }
.about-quote { padding-top: 120px; padding-bottom: 120px; }
.about-quote blockquote { max-width: 1050px; margin: 0; font-size: clamp(2.7rem, 7vw, 6rem); line-height: 1; letter-spacing: -.055em; }
.about-quote p { margin-top: 25px; color: var(--muted); font-family: 'Geist Mono Variable', monospace; font-size: .7rem; }

.contact-header { padding-bottom: 80px; }
.contact-layout { display: grid; gap: 72px; padding-bottom: 120px; }
.contact-details { display: grid; gap: 42px; align-content: start; }
.contact-details h2 { margin-bottom: 12px; font-size: .9rem; letter-spacing: 0; }
.contact-details p, .contact-details a { display: block; color: var(--muted); font-size: .84rem; }
.contact-details a { min-height: 32px; }
.demo-note { max-width: 360px; padding-top: 16px; border-top: 1px solid var(--line); font-size: .7rem !important; }
.contact-form { display: flex; flex-direction: column; gap: 24px; }
.contact-form > .button { align-self: flex-start; min-width: 180px; }
.contact-success { min-height: 500px; display: flex; flex-direction: column; align-items: flex-start; justify-content: center; }
.contact-success h2 { max-width: 520px; margin: 24px 0 14px; font-size: clamp(2.3rem, 7vw, 4.8rem); }
.contact-success p { max-width: 430px; margin-bottom: 28px; color: var(--muted); }
.not-found { min-height: 80dvh; padding-bottom: 80px; display: flex; flex-direction: column; align-items: flex-start; justify-content: center; }
.not-found > span { font-family: 'Geist Mono Variable', monospace; font-size: .75rem; }
.not-found h1 { margin: 18px 0; font-size: clamp(3rem, 10vw, 7rem); }
.not-found p { margin-bottom: 28px; color: var(--muted); }
.page-loader { min-height: 100dvh; display: flex; align-items: center; justify-content: center; gap: 7px; }
.page-loader span { width: 8px; height: 8px; background: var(--forest); animation: loader 1s ease-in-out infinite alternate; }
.page-loader span:nth-child(2) { animation-delay: .15s; }
.page-loader span:nth-child(3) { animation-delay: .3s; }
@keyframes loader { to { opacity: .25; transform: translateY(-8px); } }

@media (min-width: 640px) {
  .page-gutter { padding-inline: 32px; }
  .site-header { padding-inline: 32px 18px; }
  .hero__content { left: 32px; right: 32px; bottom: 54px; }
  .featured-grid { grid-template-columns: repeat(2, 1fr); }
  .featured-grid .product-card:first-child { grid-column: span 2; width: 70%; }
  .featured-grid .product-card:first-child .product-card__media { aspect-ratio: 5 / 4; }
  .material-preview__swatches { grid-template-columns: repeat(5, 1fr); }
  .project-feature__content { padding: 0 32px 54px; }
  .consultation-strip { flex-direction: row; align-items: center; justify-content: space-between; }
  .footer-grid { grid-template-columns: repeat(2, 1fr); }
  .inquiry-modal { padding-inline: 32px; }
  .form-grid { grid-template-columns: repeat(2, 1fr); }
  .catalog-grid .product-card__meta { display: flex; }
  .catalog-grid .product-card__price { margin-top: 0; text-align: right; }
  .product-specs { grid-template-columns: repeat(3, 1fr); }
  .project-gallery { grid-template-columns: 1.15fr .85fr; align-items: start; }
  .project-gallery img:nth-child(2) { margin-top: 14vw; }
  .material-library { grid-template-columns: repeat(3, 1fr); gap-inline: 18px; }
  .principles { grid-template-columns: repeat(3, 1fr); gap: 28px; }
}

/* Keep image-led sections visually complete on phones. A clipped reveal can leave
   a tall, empty-looking block in the viewport before IntersectionObserver fires. */
@media (max-width: 767px) {
  .image-reveal {
    clip-path: none !important;
  }
}

@media (max-width: 639px) {
  .material-swatch--mobile-only { display: block; }
}

@media (min-width: 768px) {
  .page-gutter { padding-inline: 4vw; }
  .site-header { padding-inline: 4vw 3vw; }
  .hero__content { left: 4vw; right: 4vw; bottom: 7vh; }
  .intro-section { padding-top: 150px; padding-bottom: 160px; }
  .featured-section { padding-bottom: 160px; }
  .collection-story { min-height: 92vh; grid-template-columns: 1.18fr .82fr; }
  .collection-story__media { min-height: 92vh; }
  .collection-story__copy { padding: 7vw; }
  .material-preview { padding-top: 150px; padding-bottom: 150px; grid-template-columns: .9fr 1.1fr; align-items: end; }
  .project-feature__content { padding: 0 4vw 6vw; }
  .home-categories { padding-top: 140px; padding-bottom: 150px; }
  .consultation-strip { padding-top: 78px; padding-bottom: 78px; }
  .site-footer { padding: 96px 4vw 26px; }
  .footer-grid { grid-template-columns: 1.2fr .7fr .9fr 1.2fr; }
  .catalog-header { padding-bottom: 72px; display: flex; align-items: flex-end; justify-content: space-between; gap: 44px; }
  .catalog-header__meta { min-width: 180px; margin: 0; }
  .product-detail { grid-template-columns: minmax(0, 1.35fr) minmax(320px, .65fr); align-items: start; }
  .product-gallery__main { aspect-ratio: 5 / 6; }
  .product-info { position: sticky; top: 100px; padding-left: 3vw; }
  .product-story { grid-template-columns: .8fr 1.2fr; align-items: center; }
  .product-story > div { padding-right: 5vw; }
  .product-story img { aspect-ratio: 5 / 4; }
  .mobile-inquiry-bar { display: none; }
  .projects-list { gap: 170px; }
  .project-row { grid-template-columns: 1.35fr .65fr; align-items: end; }
  .project-row:nth-child(even) { grid-template-columns: .65fr 1.35fr; }
  .project-row:nth-child(even) .project-row__media { grid-column: 2; }
  .project-row:nth-child(even) .project-row__copy { grid-column: 1; grid-row: 1; }
  .project-row--2 .project-row__media { margin-left: 9vw; }
  .project-row--3 { grid-template-columns: .85fr 1.15fr; }
  .project-row--3 .project-row__media { width: 78%; }
  .project-narrative { grid-template-columns: 1.5fr .5fr; }
  .material-library { grid-template-columns: repeat(4, 1fr); gap: 70px 20px; }
  .material-care { grid-template-columns: 1.15fr .85fr; }
  .material-care img { height: 78vh; }
  .material-care > div { padding: 7vw; }
  .about-manifesto { padding-top: 150px; padding-bottom: 160px; }
  .about-manifesto > div:first-child { display: grid; grid-template-columns: 1.3fr .7fr; align-items: end; gap: 6vw; }
  .studio-story { grid-template-columns: 1.15fr .85fr; }
  .studio-story img { height: 90vh; }
  .studio-story > div { padding: 7vw; }
  .contact-layout { grid-template-columns: .65fr 1.35fr; }
  .contact-details { position: sticky; top: 110px; }
}

@media (min-width: 1024px) {
  .site-header { height: 72px; grid-template-columns: 1fr auto 1fr; }
  .desktop-nav { display: flex; align-items: center; gap: clamp(20px, 2.4vw, 42px); font-size: .8rem; }
  .desktop-nav a { min-height: 44px; display: inline-flex; align-items: center; position: relative; }
  .desktop-nav a::after { content: ''; position: absolute; left: 0; right: 100%; bottom: 8px; height: 1px; background: currentColor; transition: right .25s ease; }
  .desktop-nav a:hover::after, .desktop-nav a.active::after { right: 0; }
  .header-actions { justify-self: end; }
  .button--header { display: inline-flex; }
  .mobile-menu-button { display: none; }
  .section-heading .text-link { display: inline-flex; }
  .featured-grid {
    grid-template-columns: 1.35fr .65fr;
    grid-template-rows: auto auto;
    align-items: stretch;
  }
  .featured-grid .product-card:first-child {
    grid-column: 1;
    grid-row: 1 / span 2;
    width: auto;
    align-self: stretch;
  }
  .featured-grid .product-card:first-child .product-card__link {
    height: 100%;
    display: flex;
    flex-direction: column;
  }
  .featured-grid .product-card:first-child .product-card__media {
    flex: 1;
    min-height: 0;
    height: auto;
    aspect-ratio: auto;
  }
  .featured-grid .product-card:nth-child(2),
  .featured-grid .product-card:nth-child(3) {
    grid-column: 2;
  }
  .featured-grid .product-card:nth-child(2) .product-card__media,
  .featured-grid .product-card:nth-child(3) .product-card__media {
    aspect-ratio: 4 / 3;
  }
  .filter-trigger { display: none; }
  .catalog-layout { display: grid; grid-template-columns: 220px 1fr; gap: 4vw; align-items: start; }
  .filter-sidebar { display: block; position: sticky; top: 96px; }
  .catalog-grid { grid-template-columns: repeat(3, 1fr); }
  .catalog-grid .product-card__meta { display: block; }
  .catalog-grid .product-card__price { margin-top: 5px; text-align: left; }
  .related-products .catalog-grid, .project-products .catalog-grid { grid-template-columns: repeat(3, 1fr); }
  .product-gallery { display: grid; grid-template-columns: 82px 1fr; gap: 12px; }
  .product-gallery__thumbs { grid-column: 1; grid-row: 1; margin: 0; display: flex; flex-direction: column; }
  .product-gallery__main { grid-column: 2; }
  .material-library { grid-template-columns: repeat(4, 1fr); }
}

@media (min-width: 1440px) {
  .page-gutter { padding-inline: max(5vw, calc((100vw - 1540px) / 2)); }
  .site-header { padding-inline: max(5vw, calc((100vw - 1540px) / 2)); }
  .hero__content { left: max(5vw, calc((100vw - 1540px) / 2)); }
  .project-feature__content { padding-left: max(5vw, calc((100vw - 1540px) / 2)); }
  .site-footer { padding-inline: max(5vw, calc((100vw - 1540px) / 2)); }
  .catalog-layout { grid-template-columns: 250px 1fr; }
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
  .hero__image { transform: none !important; }
}

@supports not (backdrop-filter: blur(12px)) {
  .site-header { background: rgba(244,244,239,.94) !important; color: var(--ink) !important; }
  .site-header--home { background: rgba(244,244,239,.94) !important; }
}
