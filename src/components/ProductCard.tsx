import { ArrowUpRight } from '@phosphor-icons/react'
import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { formatPrice } from '../data'
import type { Product } from '../types'
import { useUi } from '../context'

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { t, tx } = useUi()
  return (
    <motion.article
      className="product-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.58, delay: Math.min(index, 5) * 0.05, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link to={`/product/${product.slug}`} className="product-card__link" aria-label={`${t('viewProduct')}: ${product.name}`}>
        <div className="product-card__media">
          <img src={product.images[0]} alt={`${product.name} in a contemporary interior`} loading="lazy" />
          <span className="product-card__arrow" aria-hidden="true"><ArrowUpRight size={20} weight="regular" /></span>
        </div>
        <div className="product-card__meta">
          <div>
            <h3>{product.name}</h3>
            <p>{tx(product.category)}</p>
          </div>
          <p className="product-card__price">{tx('From')} {formatPrice(product.priceFrom)}</p>
        </div>
      </Link>
    </motion.article>
  )
}
