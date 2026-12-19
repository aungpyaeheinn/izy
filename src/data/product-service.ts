import { matchingGenders, type Product, type ProductGender } from './products'
import { supabase } from '../lib/supabase'

type ProductRow = {
  id: string
  name: string
  category: Product['category']
  gender: ProductGender
  price: number
  compare_at: number | null
  image_url: string
  images: string[]
  color: string
  colors: string[]
  sizes: string[]
  description: string
  stock: number
  label: string | null
  is_active: boolean
  created_at: string
}

export type ProductInput = Omit<Product, 'soldOut'> & { isActive: boolean }

function requireSupabase() {
  if (!supabase) throw new Error('Supabase is not configured.')
  return supabase
}

function toProduct(row: ProductRow): Product {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    gender: row.gender,
    price: row.price,
    ...(row.compare_at === null ? {} : { compareAt: row.compare_at }),
    image: row.image_url,
    images: row.images,
    color: row.color,
    colors: row.colors,
    sizes: row.sizes,
    description: row.description,
    stock: row.stock,
    ...(row.label ? { label: row.label } : {}),
    soldOut: row.stock <= 0,
  }
}

export async function fetchProducts(gender: ProductGender = 'UNISEX'): Promise<Product[]> {
  const { data, error } = await requireSupabase()
    .from('products')
    .select('*')
    .eq('is_active', true)
    .in('gender', matchingGenders(gender))
    .order('created_at', { ascending: false })

  if (error) throw error
  return (data as ProductRow[]).map(toProduct)
}

export async function fetchAdminProducts(): Promise<(Product & { isActive: boolean })[]> {
  const { data, error } = await requireSupabase()
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return (data as ProductRow[]).map(row => ({ ...toProduct(row), isActive: row.is_active }))
}

export async function saveProduct(product: ProductInput, files: File[]): Promise<void> {
  const client = requireSupabase()
  const id = product.id || crypto.randomUUID()
  const uploadedUrls: string[] = []

  for (const file of files) {
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-')
    const path = `${id}/${crypto.randomUUID()}-${safeName}`
    const { error } = await client.storage.from('product-images').upload(path, file, {
      cacheControl: '3600',
      upsert: false,
    })
    if (error) throw error
    uploadedUrls.push(client.storage.from('product-images').getPublicUrl(path).data.publicUrl)
  }

  const images = [...product.images, ...uploadedUrls]
  const { error } = await client.from('products').upsert({
    id,
    name: product.name,
    category: product.category,
    gender: product.gender,
    price: product.price,
    compare_at: product.compareAt ?? null,
    image_url: images[0] ?? product.image,
    images,
    color: product.color,
    colors: product.colors,
    sizes: product.sizes,
    description: product.description,
    stock: product.stock ?? 0,
    label: product.label ?? null,
    is_active: product.isActive,
  })

  if (error) throw error
}

export async function deleteProduct(id: string): Promise<void> {
  const { error } = await requireSupabase().from('products').delete().eq('id', id)
  if (error) throw error
}
