export type Category = 'Sofas' | 'Lounge chairs' | 'Tables' | 'Accessories'

export type Product = {
  slug: string
  name: string
  category: Category
  collection: string
  designer: string
  priceFrom: number
  materials: string[]
  colors: string[]
  dimensions: string
  images: string[]
  description: string
  featured?: boolean
}

export type Project = {
  slug: string
  name: string
  location: string
  year: string
  summary: string
  description: string
  images: string[]
  products: string[]
}

export type Material = {
  name: string
  family: 'Wood' | 'Textile' | 'Leather' | 'Metal' | 'Stone'
  color: string
  texture?: string
  note: string
  products: string[]
}

export type Locale = 'en' | 'de'
