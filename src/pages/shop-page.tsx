import { useEffect, useMemo, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { ArrowDownWideNarrow, SlidersHorizontal } from 'lucide-react'
import type { Product } from '../data/products'
import { useCatalog } from '../context/catalog-context'
import { ProductCard } from '../components/product-card'
import { GenderSelector } from '../components/gender-selector'

type Sort = 'featured' | 'newest' | 'price-low' | 'price-high'

export function ShopPage({ category }: { category?: Product['category'] }) {
  const { products, loading, error } = useCatalog()
  const [params] = useSearchParams()
  const [sort, setSort] = useState<Sort>('featured')
  const [filterOpen, setFilterOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState(category ?? 'ALL')
  useEffect(() => { setSelectedCategory(category ?? 'ALL') }, [category])
  const query = (params.get('q') || '').toLowerCase()
  const shownProducts = useMemo(() => {
    let result = products.filter(product => (selectedCategory === 'ALL' || product.category === selectedCategory) && `${product.name} ${product.category} ${product.color}`.toLowerCase().includes(query))
    if (sort === 'price-low') result = [...result].sort((a, b) => a.price - b.price)
    if (sort === 'price-high') result = [...result].sort((a, b) => b.price - a.price)
    if (sort === 'newest') result = [...result].reverse()
    return result
  }, [products, selectedCategory, sort, query])

  const title = query ? `RESULTS FOR “${params.get('q')}”` : category ? category === 'ACCESSORIES' ? 'OBJECTS' : category : 'ALL PRODUCTS'
  return <main className="shop-page section-shell">
    <div className="shop-breadcrumb font-mono tiny"><Link to="/">HOME</Link><span>/</span><span>SHOP</span>{category && <><span>/</span><span>{title}</span></>}</div>
    <GenderSelector />
    <div className="shop-title-row"><div><span className="section-index font-mono tiny">COLLECTION 001 — 2026</span><h1>{title}<span>®</span></h1><p>{shownProducts.length} PIECES / BUILT TO BE WORN.</p></div><div className="shop-side-note font-mono tiny">INDEPENDENT UNIFORM<br />YANGON, MYANMAR</div></div>
    <div className="shop-toolbar"><button className={`filter-toggle ${filterOpen ? 'active' : ''}`} onClick={() => setFilterOpen(value => !value)}><SlidersHorizontal size={15} /> FILTER <span>{selectedCategory === 'ALL' ? '—' : '01'}</span></button><span className="font-mono tiny muted shop-count">{shownProducts.length} ITEMS</span><label className="sort-control font-mono tiny">SORT BY <ArrowDownWideNarrow size={14} /><select value={sort} onChange={e => setSort(e.target.value as Sort)}><option value="featured">FEATURED</option><option value="newest">NEWEST</option><option value="price-low">PRICE: LOW TO HIGH</option><option value="price-high">PRICE: HIGH TO LOW</option></select></label></div>
    {filterOpen && <div className="filter-row">{(['ALL', 'TOPS', 'OUTERWEAR', 'BOTTOMS', 'ACCESSORIES'] as const).map(option => <button key={option} onClick={() => setSelectedCategory(option)} className={selectedCategory === option ? 'filter-chip selected' : 'filter-chip'}>{option}</button>)}</div>}
    {error ? <div className="catalog-message" role="alert">PRODUCTS COULD NOT BE LOADED: {error}</div> : loading ? <div className="catalog-message">LOADING PRODUCTS...</div> : shownProducts.length ? <div className="product-grid shop-grid">{shownProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div> : <div className="no-results"><span className="font-mono tiny">[ 404 / NO MATCH ]</span><h2>NOTHING FOUND.</h2><p>Try a different search or reset the filters.</p><button className="button button-dark" onClick={() => { setSelectedCategory('ALL'); }}>RESET FILTERS</button></div>}
  </main>
}
