import { Link } from 'react-router-dom'
import type { Product } from '../data/products'
import { formatPrice, productCode } from '../data/products'

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return <Link to={`/product/${product.id}`} className="product-card" aria-label={`${productCode(product)}, ${product.name}, ${formatPrice(product.price)}`} style={{ animationDelay: `${index * 35}ms` }}>
    <div className="product-image-wrap"><img src={product.image} alt={product.name} loading="lazy" />{product.soldOut && <span className="soldout-label">SOLD OUT</span>}</div>
    <div className="product-card-meta"><span className="product-code font-mono">{productCode(product)}</span><span className="product-price">{formatPrice(product.price)}</span></div>
  </Link>
}
