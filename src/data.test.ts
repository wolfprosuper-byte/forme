import { describe, expect, it } from 'vitest'
import { filterProducts, formatPrice, products } from './data'

describe('catalog filtering', () => {
  it('filters by category and maximum price', () => {
    const result = filterProducts(products, { categories: ['Tables'], max: 1800 })
    expect(result.map((item) => item.slug)).toEqual(['axis-coffee-table', 'fold-side-table'])
  })

  it('searches across names, designers and materials', () => {
    expect(filterProducts(products, { query: 'travertine' })).toHaveLength(2)
    expect(filterProducts(products, { query: 'Anika Roth' })).toHaveLength(3)
  })

  it('formats euro prices without decimals', () => {
    expect(formatPrice(5200)).toContain('5,200')
  })
})
