import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowUpRight, Check, Plus, Minus } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { formatPrice, productCode } from '../data/products'
import { useCatalog } from '../context/catalog-context'
import { useCart } from '../context/cart-context'
import { ProductCard } from '../components/product-card'

export function ProductPage({ onCartOpen }: { onCartOpen: () => void }) {
  const { id } = useParams()
  const { products, loading, error } = useCatalog()
  const product = products.find(item => item.id === id)
  const [size, setSize] = useState('')
  const [color, setColor] = useState(product?.color || '')
  const [activeImage, setActiveImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  useEffect(() => { setSize(''); setColor(product?.color || ''); setActiveImage(0); setQuantity(1) }, [product?.id, product?.color])
  const { addItem } = useCart()
  const navigate = useNavigate()

  if (loading) return <main className="not-found"><span className="font-mono tiny">LOADING PRODUCT...</span></main>
  if (error) return <main className="not-found"><span className="font-mono tiny" role="alert">PRODUCTS COULD NOT BE LOADED: {error}</span><Link to="/shop" className="button button-dark">BACK TO SHOP</Link></main>
  if (!product) return <main className="not-found"><span className="font-mono tiny">[ PRODUCT NOT FOUND ]</span><h1>WRONG TURN.</h1><Link to="/shop" className="button button-dark">BACK TO SHOP</Link></main>

  const handleAdd = () => {
    if (!size) return
    for (let i = 0; i < quantity; i++) addItem(product, size, color)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1800)
    onCartOpen()
  }
  const related = products.filter(item => item.id !== product.id && item.category === product.category).slice(0, 3)

  return <main className="product-page section-shell">
    <div className="shop-breadcrumb font-mono tiny"><Link to="/">HOME</Link><span>/</span><Link to="/shop">SHOP</Link><span>/</span><span>{product.name}</span></div>
    <div className="product-detail-grid">
      <div className="product-gallery"><div className="product-main-image"><img src={product.images[activeImage] || product.image} alt={product.name} /><span className="image-index font-mono tiny">0{activeImage + 1} / 0{product.images.length}</span></div><div className="product-thumbnails">{product.images.map((image, index) => <button key={image} onClick={() => setActiveImage(index)} className={activeImage === index ? 'thumbnail active' : 'thumbnail'}><img src={image} alt={`${product.name} view ${index + 1}`} /></button>)}</div></div>
      <div className="product-info"><span className="section-index font-mono tiny">IZY / {productCode(product)}</span><h1>{product.name}</h1><div className="product-detail-price">{formatPrice(product.price)} <span className="font-mono tiny">MMK</span></div><p className="stock-status font-mono tiny">{product.soldOut ? 'SOLD OUT' : 'IN STOCK'}</p><p className="product-description">{product.description}</p>
        <div className="option-block"><div className="option-heading"><span className="font-mono tiny">01 / COLOUR</span><span className="font-mono tiny muted">{color.toUpperCase()}</span></div><div className="swatch-list">{product.colors.map(option => <button key={option} aria-label={option} title={option} onClick={() => setColor(option)} className={`swatch ${color === option ? 'selected' : ''}`}><span style={{ background: option.toLowerCase().includes('white') || option.toLowerCase().includes('bone') || option.toLowerCase().includes('natural') || option.toLowerCase().includes('stone') ? '#e8e3d7' : option.toLowerCase().includes('olive') ? '#77795a' : option.toLowerCase().includes('indigo') ? '#34485f' : option.toLowerCase().includes('grey') || option.toLowerCase().includes('charcoal') ? '#777' : '#171717' }} /></button>)}</div></div>
        <div className="option-block"><div className="option-heading"><span className="font-mono tiny">02 / SELECT SIZE</span><button className="size-guide" onClick={() => alert('Size guide: S / M / L / XL. Contact us for measurements.')}>SIZE GUIDE <ArrowUpRight size={12} /></button></div><div className="size-list">{product.sizes.map(option => <button key={option} onClick={() => setSize(option)} className={size === option ? 'size-option selected' : 'size-option'}>{option}</button>)}</div>{!size && <span className="font-mono tiny muted size-hint">PLEASE SELECT A SIZE.</span>}</div>
        <div className="add-row">
          <div className="quantity-control product-quantity">
            <button onClick={() => setQuantity(n => Math.max(1, n - 1))} aria-label="Decrease quantity"><Minus size={14} /></button>
            <span>{quantity}</span>
            <button onClick={() => setQuantity(n => n + 1)} aria-label="Increase quantity"><Plus size={14} /></button>
          </div>
          <button className="button button-acid add-button" onClick={handleAdd} disabled={product.soldOut}>
            {product.soldOut ? 'SOLD OUT' : added ? <>ADDED TO BAG <Check size={17} /></> : <>ADD TO BAG <ArrowUpRight size={17} /></>}
          </button>
        </div>
        <div className="product-accordions"><details open><summary>DESCRIPTION <Plus size={15} /></summary><p>{product.description} Designed in Yangon. Made to be part of your everyday rotation.</p></details><details><summary>DELIVERY & RETURNS <Plus size={15} /></summary><p>Orders are processed within 2–4 business days. Delivery fees and timing are confirmed at checkout. Unworn items may be returned within 7 days of delivery.</p></details><details><summary>CARE NOTES <Plus size={15} /></summary><p>Wash inside out with similar colours. Avoid bleach. Hang dry where possible.</p></details></div>
        <button className="back-link font-mono tiny" onClick={() => navigate(-1)}><ArrowLeft size={14} /> BACK TO PREVIOUS PAGE</button>
      </div>
    </div>
    {related.length > 0 && <section className="related-section"><div className="section-heading"><div><span className="section-index font-mono tiny">YOU MAY ALSO LIKE</span><h2>KEEP LOOKING.</h2></div><Link to="/shop" className="text-link">VIEW ALL <ArrowUpRight size={16} /></Link></div><div className="product-grid">{related.map((item, index) => <ProductCard key={item.id} product={item} index={index} />)}</div></section>}
  </main>
}
