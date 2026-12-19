export const productGenders = ['MALE', 'FEMALE', 'UNISEX'] as const
export type ProductGender = typeof productGenders[number]

export function isProductGender(value: string | null): value is ProductGender {
  return value === 'MALE' || value === 'FEMALE' || value === 'UNISEX'
}

export function matchingGenders(gender: ProductGender): ProductGender[] {
  if (gender === 'MALE') return ['MALE', 'UNISEX']
  if (gender === 'FEMALE') return ['FEMALE', 'UNISEX']
  return ['MALE', 'FEMALE', 'UNISEX']
}

export type Product = {
  id: string
  name: string
  category: 'TOPS' | 'OUTERWEAR' | 'BOTTOMS' | 'ACCESSORIES'
  gender: ProductGender
  price: number
  compareAt?: number
  image: string
  images: string[]
  color: string
  colors: string[]
  sizes: string[]
  description: string
  stock?: number
  label?: string
  soldOut?: boolean
}

const categoryCodes: Record<Product['category'], string> = {
  TOPS: 'TOP',
  OUTERWEAR: 'OUT',
  BOTTOMS: 'BOT',
  ACCESSORIES: 'ACC',
}

export function productCode(product: Product) {
  const sampleId = product.id.match(/^[a-z]+-(\d+)$/i)
  const suffix = sampleId?.[1] ?? product.id.slice(-6)
  return `${categoryCodes[product.category]}-${suffix.toUpperCase()}`
}

const image = (id: string, width = 1000) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

export const sampleProducts: Product[] = [
  {
    id: 'ah-001', name: 'DARK / BOX TEE', category: 'TOPS', gender: 'UNISEX', price: 68000,
    image: image('photo-1521572163474-6864f9cf17ab'), images: [image('photo-1521572163474-6864f9cf17ab'), image('photo-1503342217505-b0a15ec3261c')],
    color: 'Washed charcoal', colors: ['Washed charcoal', 'Bone', 'Black'], sizes: ['S', 'M', 'L', 'XL'],
    description: 'An everyday uniform with a heavyweight hand feel. Relaxed boxy fit, dropped shoulder and a clean finish.', label: 'BEST SELLER',
  },
  {
    id: 'ah-002', name: 'OFF-GRID / ZIP HOODIE', category: 'OUTERWEAR', gender: 'UNISEX', price: 148000,
    image: image('photo-1556821840-3a63f95609a7'), images: [image('photo-1556821840-3a63f95609a7'), image('photo-1551488831-00ddcb6c6bd3')],
    color: 'Concrete grey', colors: ['Concrete grey', 'Black'], sizes: ['S', 'M', 'L', 'XL'],
    description: 'A structured layer built for late starts and longer nights. Heavy fleece with a relaxed, oversized silhouette.', label: 'NEW DROP',
  },
  {
    id: 'ah-003', name: 'NO SIGNAL / TRACK JACKET', category: 'OUTERWEAR', gender: 'UNISEX', price: 185000,
    image: image('photo-1551028719-00167b16eac5'), images: [image('photo-1551028719-00167b16eac5'), image('photo-1548126032-079a0fb0099d')],
    color: 'Night black', colors: ['Night black', 'Olive'], sizes: ['S', 'M', 'L'],
    description: 'Lightweight technical outerwear with a sharp collar, zip front and adjustable hem.',
  },
  {
    id: 'ah-004', name: 'STATIC / WIDE LEG DENIM', category: 'BOTTOMS', gender: 'UNISEX', price: 132000,
    image: image('photo-1542272604-787c3835535d'), images: [image('photo-1542272604-787c3835535d'), image('photo-1541099649105-f69ad21f3246')],
    color: 'Faded indigo', colors: ['Faded indigo', 'Washed black'], sizes: ['28', '30', '32', '34', '36'],
    description: 'A wide-leg profile with room to move. Mid-rise fit and a washed finish that gets better with wear.',
  },
  {
    id: 'ah-005', name: 'FREQUENCY / LONG SLEEVE', category: 'TOPS', gender: 'UNISEX', price: 92000,
    image: image('photo-1503342217505-b0a15ec3261c'), images: [image('photo-1503342217505-b0a15ec3261c'), image('photo-1529139574466-a303027c1d8b')],
    color: 'Optic white', colors: ['Optic white', 'Black'], sizes: ['S', 'M', 'L', 'XL'],
    description: 'A long-sleeve staple with a clean front and considered proportions. Made for layering or wearing alone.',
  },
  {
    id: 'ah-006', name: '6-PANEL CAP', category: 'ACCESSORIES', gender: 'UNISEX', price: 52000,
    image: image('photo-1588850561407-ed78c282e89b'), images: [image('photo-1588850561407-ed78c282e89b')],
    color: 'Black', colors: ['Black', 'Olive', 'Stone'], sizes: ['OS'],
    description: 'A low-profile six-panel cap with an adjustable back strap and understated embroidery.', label: 'CORE ITEM',
  },
  {
    id: 'ah-007', name: 'NO FIXED ADDRESS / CARGO', category: 'BOTTOMS', gender: 'UNISEX', price: 158000,
    image: image('photo-1515886657613-9f3515b0c78f'), images: [image('photo-1515886657613-9f3515b0c78f'), image('photo-1517841905240-472988babdf9')],
    color: 'Dust olive', colors: ['Dust olive', 'Black'], sizes: ['28', '30', '32', '34'],
    description: 'Utility-inspired cargo pants with a generous leg, functional pockets and adjustable details.',
  },
  {
    id: 'ah-008', name: 'MINI TOTE', category: 'ACCESSORIES', gender: 'UNISEX', price: 45000,
    image: image('photo-1590871499866-0e5be6e7c2d1'), images: [image('photo-1590871499866-0e5be6e7c2d1')],
    color: 'Natural', colors: ['Natural', 'Black'], sizes: ['OS'],
    description: 'A compact carry-all for the essentials. Durable canvas with reinforced handles.',
  },
]

export const formatPrice = (price: number) => `MMK ${price.toLocaleString('en-US')}`
