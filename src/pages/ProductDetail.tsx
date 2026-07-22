import { ArrowLeft, ArrowRight, Check } from '@phosphor-icons/react'
import { AnimatePresence, motion, type PanInfo } from 'motion/react'
import { useMemo, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { formatPrice, getProduct, products } from '../data'
import { useUi } from '../context'
import { usePageMeta } from '../hooks'
import { ProductCard } from '../components/ProductCard'
import { Reveal } from '../components/Reveal'

export function ProductDetail() {
  const { slug } = useParams()
  const product = getProduct(slug)
  if (!product) return <Navigate to="/collection" replace />
  return <ProductPage product={product} />
}

function ProductPage({ product }: { product: NonNullable<ReturnType<typeof getProduct>> }) {
  usePageMeta(product.name, product.description)
  const { openInquiry, t, tx } = useUi()
  const [activeImage, setActiveImage] = useState(0)
  const [material, setMaterial] = useState(product.materials[0])
  const [color, setColor] = useState(product.colors[0])
  const related = useMemo(() => products.filter((item) => item.slug !== product.slug && (item.category === product.category || item.collection === product.collection)).slice(0, 3), [product])

  const chooseColor = (value: string, index: number) => {
    setColor(value)
    setActiveImage(index % product.images.length)
  }

  const swipeImage = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -55) setActiveImage((index) => Math.min(product.images.length - 1, index + 1))
    if (info.offset.x > 55) setActiveImage((index) => Math.max(0, index - 1))
  }

  return (
    <div className="product-page page-top">
      <div className="product-breadcrumb page-gutter"><Link to="/collection"><ArrowLeft size={18} /> {t('products')}</Link><span>{tx(product.category)}</span></div>
      <section className="product-detail page-gutter">
        <div className="product-gallery">
          <div className="product-gallery__main">
            <AnimatePresence mode="wait"><motion.img key={product.images[activeImage]} src={product.images[activeImage]} alt={`${product.name}, ${color} finish`} initial={{ opacity: 0.35 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.18} dragMomentum={false} onDragEnd={swipeImage} /></AnimatePresence>
          </div>
          <div className="product-gallery__thumbs" role="list" aria-label="Product images">
            {product.images.map((image, index) => <button key={image} className={activeImage === index ? 'active' : ''} onClick={() => setActiveImage(index)} aria-label={`View image ${index + 1}`}><img src={image} alt="" /></button>)}
          </div>
        </div>
        <aside className="product-info">
          <div className="product-info__heading"><p>{tx(product.collection)} {tx('collection')}</p><h1>{product.name}</h1><span>{tx('From')} {formatPrice(product.priceFrom)}</span></div>
          <p className="product-info__description">{tx(product.description)}</p>
          <div className="variant-group"><div className="variant-group__head"><h2>{t('material')}</h2><span>{material}</span></div><div className="variant-buttons">{product.materials.map((value) => <button key={value} className={material === value ? 'selected' : ''} onClick={() => setMaterial(value)}>{value}{material === value && <Check size={15} />}</button>)}</div></div>
          <div className="variant-group"><div className="variant-group__head"><h2>{t('color')}</h2><span>{color}</span></div><div className="product-colors">{product.colors.map((value, index) => <button key={value} className={color === value ? 'selected' : ''} onClick={() => chooseColor(value, index)} aria-label={`Select ${value}`}><span className={`color-chip color-chip--${value.toLowerCase().replaceAll(' ', '-')}`} /><small>{value}</small></button>)}</div></div>
          <div className="product-specs"><div><span>{tx('Dimensions')}</span><p>{product.dimensions}</p></div><div><span>{tx('Designer')}</span><p>{product.designer}</p></div><div><span>{tx('Lead time')}</span><p>6-10 weeks</p></div></div>
          <button className="button button--forest button--full product-inquiry" onClick={() => openInquiry(product)}>{t('inquiry')}</button>
          <p className="product-note">{tx('Material samples and delivery estimates are provided during your personal consultation.')}</p>
        </aside>
      </section>

      <section className="product-story page-gutter">
        <Reveal><p className="eyebrow">{tx('Designed for daily use')}</p><h2>{tx('Comfort, resolved through structure.')}</h2><p>{tx('Every junction is considered for long-term repair and renewal. Covers can be replaced, surfaces refinished and individual components serviced.')}</p></Reveal>
        <img src={product.images[1]} alt={`${product.name} material and construction detail`} loading="lazy" />
      </section>

      <section className="related-products page-gutter"><div className="section-heading"><h2>{tx('Related pieces')}</h2><Link className="text-link" to="/collection">{tx('All products')} <ArrowRight size={18} /></Link></div><div className="catalog-grid">{related.map((item, index) => <ProductCard key={item.slug} product={item} index={index} />)}</div></section>
      <div className="mobile-inquiry-bar"><div><span>{product.name}</span><small>{tx('From')} {formatPrice(product.priceFrom)}</small></div><button className="button button--forest" onClick={() => openInquiry(product)}>{t('inquiry')}</button></div>
    </div>
  )
}
