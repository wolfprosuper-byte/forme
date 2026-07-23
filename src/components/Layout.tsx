import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, List, MagnifyingGlass, X } from '@phosphor-icons/react'
import { useEffect, useState, type FormEvent } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useUi } from '../context'
import { useEscape, useLockBody } from '../hooks'
import { SearchOverlay } from './SearchOverlay'
import { InquiryModal } from './InquiryModal'

export function Layout() {
  const location = useLocation()
  const { locale, setLocale, t, setSearchOpen, menuOpen, setMenuOpen, openInquiry } = useUi()
  const { scrollY } = useScroll()
  const isHome = location.pathname === '/'
  const background = useTransform(scrollY, [0, 160], isHome ? ['rgba(244,244,239,0)', 'rgba(244,244,239,.96)'] : ['rgba(244,244,239,.62)', 'rgba(244,244,239,.62)'])
  const color = useTransform(scrollY, [0, 160], isHome ? ['#f7f7f2', '#161b18'] : ['#161b18', '#161b18'])

  useEscape(() => setMenuOpen(false), menuOpen)
  useLockBody(menuOpen)

  useEffect(() => {
    setMenuOpen(false)
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [location.key, setMenuOpen])

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">{t('skipToContent')}</a>
      <motion.header className={`site-header${isHome ? ' site-header--home' : ''}`} style={{ backgroundColor: background, color }}>
        <Link to="/" className="wordmark" aria-label="FORME home">FORME</Link>
        <nav className="desktop-nav" aria-label={t('primaryNavigation')}>
          <NavLink to="/collection">{t('products')}</NavLink>
          <NavLink to="/projects">{t('projects')}</NavLink>
          <NavLink to="/materials">{t('materials')}</NavLink>
          <NavLink to="/about">{t('about')}</NavLink>
        </nav>
        <div className="header-actions">
          <button className="locale-switch" onClick={() => setLocale(locale === 'en' ? 'de' : 'en')} aria-label={`${locale.toUpperCase()} — switch language to ${locale === 'en' ? 'German' : 'English'}`}>{locale.toUpperCase()}</button>
          <button className="icon-button" onClick={() => setSearchOpen(true)} aria-label={t('search')}><MagnifyingGlass size={21} /></button>
          <button className="button button--header" onClick={() => openInquiry()}>{t('inquiry')}</button>
          <button className="icon-button mobile-menu-button" onClick={() => setMenuOpen(true)} aria-label={t('menu')}><List size={23} /></button>
        </div>
      </motion.header>
      <AnimatePresence>
        {menuOpen && (
          <motion.div key="mobile-menu" className="mobile-menu" role="dialog" aria-modal="true" aria-label={t('mobileNavigation')} initial={{ y: '-100%' }} animate={{ y: 0 }} exit={{ y: '-100%' }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
            <div className="mobile-menu__head"><span className="wordmark wordmark--dark">FORME</span><button className="icon-button" onClick={() => setMenuOpen(false)} aria-label={t('close')}><X size={24} /></button></div>
            <nav aria-label={t('mobileNavigation')}>
              {[['/collection', t('products')], ['/projects', t('projects')], ['/materials', t('materials')], ['/about', t('about')], ['/contact', t('contact')]].map(([to, label]) => <Link key={to} to={to} onClick={() => setMenuOpen(false)}>{label}<ArrowRight size={22} /></Link>)}
            </nav>
            <button className="button button--forest button--full" onClick={() => { setMenuOpen(false); openInquiry() }}>{t('inquiry')}</button>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence mode="wait">
        <motion.main id="main-content" key={location.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.28 }}>
          <Outlet />
        </motion.main>
      </AnimatePresence>
      <Footer />
      <SearchOverlay />
      <InquiryModal />
    </div>
  )
}

function Footer() {
  const { t, tx, openInquiry } = useUi()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle')
  const submit = (event: FormEvent) => {
    event.preventDefault()
    setStatus('loading')
    window.setTimeout(() => setStatus('success'), 650)
  }
  return (
    <footer className="site-footer">
      <div className="footer-intro"><h2>{tx('Furniture for rooms that are lived in.')}</h2><button className="button button--light" onClick={() => openInquiry()}>{t('inquiry')}</button></div>
      <div className="footer-grid">
        <div><span className="wordmark">FORME</span><p>{tx('Considered furniture, designed in Berlin.')}</p></div>
        <nav aria-label={t('footerNavigation')}><Link to="/collection">{t('products')}</Link><Link to="/projects">{t('projects')}</Link><Link to="/materials">{t('materials')}</Link><Link to="/contact">{t('contact')}</Link></nav>
        <div><p>FORME Studio<br />Potsdamer Str. 91<br />10785 Berlin, Germany</p><p>Mon-Fri, 10:00-18:00</p></div>
        <form className="newsletter" onSubmit={submit}><label htmlFor="newsletter-email">{t('newsletter')}</label>{status === 'success' ? <p>{tx('Thank you. Please check your inbox.')}</p> : <div><input id="newsletter-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={tx('Email address')} required /><button type="submit" disabled={status === 'loading'} aria-label={t('subscribe')}><ArrowRight size={20} /></button></div>}</form>
      </div>
      <div className="footer-legal"><span>© 2026 FORME</span><a href="#privacy">{tx('Privacy')}</a><a href="#terms">{tx('Terms')}</a><span>{tx('Demo concept')}</span></div>
    </footer>
  )
}
