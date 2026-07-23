import type { Material, Product, Project } from './types'

const images = {
  hero: '/assets/hero.jpg',
  living1: '/assets/living-01.jpg',
  living2: '/assets/living-02.jpg',
  sofa1: '/assets/sofa-01.jpg',
  sofa2: '/assets/sofa-02.jpg',
  chair1: '/assets/chair-01.jpg',
  chair2: '/assets/chair-02.jpg',
  table1: '/assets/table-01.jpg',
  table2: '/assets/table-02.jpg',
  detail1: '/assets/detail-01.jpg',
  detail2: '/assets/detail-02.jpg',
  project1: '/assets/project-01.jpg',
  project2: '/assets/project-02.jpg',
  project3: '/assets/project-03.jpg',
  projectTiergartenCover: '/assets/project-tiergarten-cover.webp',
  projectTiergartenDetail4: '/assets/project-tiergarten-detail-04.webp',
  projectHarbourCover: '/assets/project-harbour-cover.webp',
  projectHarbourDetail4: '/assets/project-harbour-detail-04.webp',
  projectCourtyardCover: '/assets/project-courtyard-cover.webp',
  projectCourtyardDetail4: '/assets/project-courtyard-detail-04.webp',
}

export const products: Product[] = [
  { slug: 'alto-modular-sofa', name: 'Alto Modular Sofa', category: 'Sofas', collection: 'Contour', designer: 'Mara Weiss', priceFrom: 5200, materials: ['Bouclé', 'Wool'], colors: ['Ivory', 'Moss', 'Graphite'], dimensions: 'W 268 × D 104 × H 72 cm', images: [images.sofa1, images.living1, images.detail1], description: 'A low modular sofa built around generous proportions and a precise timber frame.', featured: true },
  { slug: 'nilo-three-seat', name: 'Nilo Three Seat', category: 'Sofas', collection: 'Contour', designer: 'Mara Weiss', priceFrom: 4300, materials: ['Linen', 'Wool'], colors: ['Sand', 'Forest', 'Ink'], dimensions: 'W 234 × D 96 × H 76 cm', images: [images.sofa2, images.living2, images.detail2], description: 'A composed three-seat sofa with softly pitched arms and a resilient natural fill.' },
  { slug: 'pavo-daybed', name: 'Pavo Daybed', category: 'Sofas', collection: 'Still', designer: 'Jonas Kern', priceFrom: 3600, materials: ['Leather', 'Oak'], colors: ['Cognac', 'Black', 'Oat'], dimensions: 'W 198 × D 82 × H 62 cm', images: [images.living2, images.detail1, images.sofa2], description: 'An open daybed balancing solid oak rails with a quiet upholstered plane.' },
  { slug: 'luma-lounge-chair', name: 'Luma Lounge Chair', category: 'Lounge chairs', collection: 'Still', designer: 'Anika Roth', priceFrom: 1850, materials: ['Wool', 'Steel'], colors: ['Moss', 'Stone', 'Rust'], dimensions: 'W 78 × D 86 × H 74 cm', images: [images.chair1, images.detail2, images.living1], description: 'A compact lounge chair with a continuous seat and finely drawn steel base.', featured: true },
  { slug: 'karo-armchair', name: 'Karo Armchair', category: 'Lounge chairs', collection: 'Contour', designer: 'Anika Roth', priceFrom: 2200, materials: ['Leather', 'Walnut'], colors: ['Tobacco', 'Forest', 'Black'], dimensions: 'W 84 × D 88 × H 70 cm', images: [images.chair2, images.living2, images.detail1], description: 'A sculptural armchair with a curved timber shell and tailored upholstery.' },
  { slug: 'taro-low-chair', name: 'Taro Low Chair', category: 'Lounge chairs', collection: 'Field', designer: 'Elin Park', priceFrom: 1450, materials: ['Linen', 'Ash'], colors: ['Flax', 'Clay', 'Charcoal'], dimensions: 'W 72 × D 80 × H 68 cm', images: [images.detail1, images.chair1, images.hero], description: 'A relaxed low chair shaped for reading, conversation and long afternoons.' },
  { slug: 'axis-coffee-table', name: 'Axis Coffee Table', category: 'Tables', collection: 'Field', designer: 'Jonas Kern', priceFrom: 1650, materials: ['Travertine', 'Steel'], colors: ['Natural', 'Graphite'], dimensions: 'W 130 × D 70 × H 32 cm', images: [images.table1, images.detail2, images.living2], description: 'A slim stone plane held by a recessed steel structure.', featured: true },
  { slug: 'fold-side-table', name: 'Fold Side Table', category: 'Tables', collection: 'Contour', designer: 'Elin Park', priceFrom: 900, materials: ['Steel'], colors: ['Forest', 'Chalk', 'Black'], dimensions: 'W 46 × D 38 × H 48 cm', images: [images.table2, images.detail1, images.living1], description: 'A folded steel side table reduced to a single continuous gesture.' },
  { slug: 'orin-low-table', name: 'Orin Low Table', category: 'Tables', collection: 'Still', designer: 'Mara Weiss', priceFrom: 2400, materials: ['Walnut', 'Stone'], colors: ['Walnut', 'Basalt'], dimensions: 'W 150 × D 74 × H 30 cm', images: [images.living1, images.table1, images.detail2], description: 'A long, grounded table pairing dark walnut with honed stone.' },
  { slug: 'vela-floor-lamp', name: 'Vela Floor Lamp', category: 'Accessories', collection: 'Field', designer: 'Sven Malik', priceFrom: 980, materials: ['Steel', 'Glass'], colors: ['Forest', 'Smoke'], dimensions: 'W 32 × D 32 × H 142 cm', images: [images.detail2, images.living2, images.hero], description: 'An indirect floor light with a slender stem and softly diffused glass.' },
  { slug: 'mira-wool-throw', name: 'Mira Wool Throw', category: 'Accessories', collection: 'Still', designer: 'Anika Roth', priceFrom: 900, materials: ['Wool'], colors: ['Moss', 'Oat', 'Ink'], dimensions: 'W 140 × L 210 cm', images: [images.detail1, images.sofa1, images.living1], description: 'A dense wool throw woven with a subtle tonal edge.' },
  { slug: 'arc-object-bowl', name: 'Arc Object Bowl', category: 'Accessories', collection: 'Contour', designer: 'Sven Malik', priceFrom: 1100, materials: ['Travertine'], colors: ['Natural', 'Graphite'], dimensions: 'W 42 × D 30 × H 12 cm', images: [images.table2, images.detail2, images.living2], description: 'A carved stone object with a shallow asymmetric hollow.' },
]

export const projects: Project[] = [
  { slug: 'tiergarten-residence', name: 'Tiergarten Residence', location: 'Berlin, Germany', year: '2026', summary: 'Soft geometries inside a restored modernist apartment.', description: 'A restrained interior where pale oak, brushed steel and wool create a calm framework for daily life. Furniture is placed to preserve long views through the apartment.', images: [images.projectTiergartenCover, images.project1, images.living1, images.detail1, images.projectTiergartenDetail4], products: ['alto-modular-sofa', 'axis-coffee-table', 'luma-lounge-chair'] },
  { slug: 'harbour-house', name: 'Harbour House', location: 'Copenhagen, Denmark', year: '2025', summary: 'A coastal home shaped by diffused northern light.', description: 'Low furniture and tactile textiles temper the concrete shell. The living room opens toward the water while maintaining distinct spaces for conversation and rest.', images: [images.projectHarbourCover, images.project2, images.living2, images.chair2, images.projectHarbourDetail4], products: ['nilo-three-seat', 'karo-armchair', 'orin-low-table'] },
  { slug: 'courtyard-apartment', name: 'Courtyard Apartment', location: 'Milan, Italy', year: '2025', summary: 'Warm timber and stone arranged around an internal garden.', description: 'The project uses a compact palette of walnut, leather and stone. Each object is positioned as part of a quiet sequence between interior rooms and the courtyard.', images: [images.projectCourtyardCover, images.project3, images.sofa2, images.table1, images.projectCourtyardDetail4], products: ['pavo-daybed', 'fold-side-table', 'vela-floor-lamp'] },
]

export const materials: Material[] = [
  { name: 'European Oak', family: 'Wood', color: '#b79b73', texture: '/assets/materials/european-oak.png', note: 'Brushed, open-grain finish with a low-sheen protective oil.', products: ['pavo-daybed'] },
  { name: 'Black Walnut', family: 'Wood', color: '#4b3327', texture: '/assets/materials/black-walnut.png', note: 'Deep tonal variation selected for structural furniture.', products: ['karo-armchair', 'orin-low-table'] },
  { name: 'Forest Wool', family: 'Textile', color: '#394c40', texture: '/assets/materials/forest-wool.png', note: 'Dense European wool with a soft, dry handle.', products: ['alto-modular-sofa', 'luma-lounge-chair'] },
  { name: 'Oat Bouclé', family: 'Textile', color: '#d8d2c2', texture: '/assets/materials/oat-boucle.png', note: 'Textural upholstery woven for durability and depth.', products: ['alto-modular-sofa'] },
  { name: 'Aniline Leather', family: 'Leather', color: '#7c4f36', texture: '/assets/materials/aniline-leather.png', note: 'Full-grain hide that develops a natural patina over time.', products: ['pavo-daybed', 'karo-armchair'] },
  { name: 'Powder-coated Steel', family: 'Metal', color: '#244336', texture: '/assets/materials/powder-coated-steel.png', note: 'Fine-textured deep forest coating with a durable matte finish.', products: ['luma-lounge-chair', 'fold-side-table', 'vela-floor-lamp'] },
  { name: 'Honed Travertine', family: 'Stone', color: '#c6b9a1', texture: '/assets/materials/honed-travertine.png', note: 'Filled and honed stone selected for quiet tonal movement.', products: ['axis-coffee-table', 'arc-object-bowl'] },
  { name: 'Basalt Stone', family: 'Stone', color: '#595b58', texture: '/assets/materials/basalt-stone.png', note: 'Fine-grain volcanic stone with a softly brushed surface.', products: ['orin-low-table'] },
]

export const collections = ['Contour', 'Still', 'Field']
export const categories = ['Sofas', 'Lounge chairs', 'Tables', 'Accessories'] as const

export function getProduct(slug?: string) {
  return products.find((product) => product.slug === slug)
}

export function getProject(slug?: string) {
  return projects.find((project) => project.slug === slug)
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat('en-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(value)
}

export function filterProducts(source: Product[], filters: { query?: string; categories?: string[]; materials?: string[]; colors?: string[]; min?: number; max?: number }) {
  const query = filters.query?.trim().toLowerCase()
  return source.filter((product) => {
    const haystack = [product.name, product.category, product.collection, product.designer, ...product.materials, ...product.colors].join(' ').toLowerCase()
    return (!query || haystack.includes(query))
      && (!filters.categories?.length || filters.categories.includes(product.category))
      && (!filters.materials?.length || product.materials.some((material) => filters.materials?.includes(material)))
      && (!filters.colors?.length || product.colors.some((color) => filters.colors?.includes(color)))
      && (filters.min == null || product.priceFrom >= filters.min)
      && (filters.max == null || product.priceFrom <= filters.max)
  })
}
