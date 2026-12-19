import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { isProductGender, matchingGenders, sampleProducts, type Product, type ProductGender } from '../data/products'
import { fetchProducts } from '../data/product-service'
import { isSupabaseConfigured } from '../lib/supabase'

type CatalogValue = {
  products: Product[]
  loading: boolean
  error: string | null
  usingSamples: boolean
}

const CatalogContext = createContext<CatalogValue | null>(null)

export function CatalogProvider({ children }: { children: ReactNode }) {
  const location = useLocation()
  const isCatalogRoute = location.pathname === '/'
    || location.pathname === '/shop'
    || location.pathname.startsWith('/collections/')
  const requestedGender = new URLSearchParams(location.search).get('gender')
  const gender: ProductGender = isCatalogRoute && isProductGender(requestedGender) ? requestedGender : 'UNISEX'
  const [products, setProducts] = useState<Product[]>(isSupabaseConfigured ? [] : sampleProducts)
  const [loading, setLoading] = useState(isSupabaseConfigured)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    setError(null)
    if (!isSupabaseConfigured) {
      const includedGenders = matchingGenders(gender)
      setProducts(sampleProducts.filter(product => includedGenders.includes(product.gender)))
      setLoading(false)
      return () => { active = false }
    }

    setLoading(true)
    fetchProducts(gender)
      .then(items => { if (active) setProducts(items) })
      .catch(cause => {
        if (active) setError(cause instanceof Error ? cause.message : 'Unable to load products.')
      })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [gender])

  const value = useMemo(() => ({
    products,
    loading,
    error,
    usingSamples: !isSupabaseConfigured,
  }), [products, loading, error])

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>
}

export function useCatalog() {
  const context = useContext(CatalogContext)
  if (!context) throw new Error('useCatalog must be used within CatalogProvider')
  return context
}
