import { Link } from 'react-router-dom'
import { useCatalog } from '../context/catalog-context'
import { ProductCard } from '../components/product-card'
import { GenderSelector } from '../components/gender-selector'

export function HomePage() {
  const { products, loading, error } = useCatalog()

  return <main className="home-page section-shell">
    <GenderSelector />
    {error ? <p className="catalog-message" role="alert">PRODUCTS COULD NOT BE LOADED: {error}</p>
      : loading ? <p className="catalog-message">LOADING PRODUCTS...</p>
        : products.length ? <div className="product-grid home-product-grid">{products.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div>
          : <div className="home-empty"><p>NO PRODUCTS AVAILABLE.</p><Link to="/shop">VIEW SHOP</Link></div>}
  </main>
}
