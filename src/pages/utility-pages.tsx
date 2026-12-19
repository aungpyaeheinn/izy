import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react'
import { formatPrice } from '../data/products'
import { useCart } from '../context/cart-context'

export function AccountPage() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  return <main className="utility-page section-shell"><span className="section-index font-mono tiny">IZY / YOUR ACCOUNT</span><h1>YOUR<br />SPACE.</h1><div className="utility-card"><h2>MEMBER ACCESS</h2><p className="muted">Sign-in is a demo in this starter project. Connect an authentication provider when you're ready for customer accounts.</p><form onSubmit={event => { event.preventDefault(); setSent(true) }}><label className="font-mono tiny" htmlFor="account-email">EMAIL ADDRESS</label><input id="account-email" type="email" required placeholder="you@email.com" value={email} onChange={event => setEmail(event.target.value)} /><button className="button button-dark">{sent ? <>REQUEST RECEIVED <Check size={16} /></> : <>CONTINUE <ArrowUpRight size={16} /></>}</button></form>{sent && <p className="font-mono tiny success-note">DEMO ONLY — NO EMAIL WAS SENT.</p>}</div><Link to="/shop" className="back-link font-mono tiny"><ArrowLeft size={14} /> BACK TO SHOP</Link></main>
}

export function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart()
  const navigate = useNavigate()
  const [placed, setPlaced] = useState(false)
  if (placed) return <main className="utility-page section-shell"><span className="section-index font-mono tiny">ORDER REQUEST / COMPLETE</span><h1>THANK<br />YOU.</h1><div className="utility-card"><h2>YOUR DEMO ORDER IS READY.</h2><p>This starter has no payment gateway or order backend connected. No payment was taken and no order was submitted to a store.</p><button className="button button-dark" onClick={() => { clearCart(); navigate('/shop') }}>CONTINUE EXPLORING <ArrowUpRight size={16} /></button></div></main>
  if (!items.length) return <main className="utility-page section-shell"><span className="section-index font-mono tiny">CHECKOUT / 00 ITEMS</span><h1>YOUR BAG<br />IS EMPTY.</h1><Link to="/shop" className="button button-dark">SHOP THE COLLECTION <ArrowUpRight size={16} /></Link></main>
  return <main className="checkout-page section-shell"><div className="shop-breadcrumb font-mono tiny"><Link to="/">HOME</Link><span>/</span><span>CHECKOUT</span></div><div className="checkout-grid"><div><span className="section-index font-mono tiny">FINAL STEP / DEMO CHECKOUT</span><h1>ALMOST<br />YOURS.</h1><p className="muted">Fill in the details to preview the checkout flow. This is a frontend demo, not a live store.</p><form className="checkout-form" onSubmit={event => { event.preventDefault(); setPlaced(true) }}><label>FULL NAME<input required placeholder="Your name" /></label><label>EMAIL ADDRESS<input type="email" required placeholder="you@email.com" /></label><label>PHONE NUMBER<input required placeholder="09xxxxxxxxx" /></label><label>DELIVERY ADDRESS<textarea required rows={3} placeholder="Township, street, building..." /></label><button className="button button-acid">REVIEW DEMO ORDER <ArrowUpRight size={17} /></button></form></div><aside className="checkout-summary"><h2>ORDER SUMMARY <span>{items.length} ITEMS</span></h2>{items.map(item => <div className="summary-item" key={`${item.product.id}-${item.size}-${item.color}`}><img src={item.product.image} alt={item.product.name} /><div><strong>{item.product.name}</strong><span className="font-mono tiny muted">{item.color} / {item.size} × {item.quantity}</span></div><b>{formatPrice(item.product.price * item.quantity)}</b></div>)}<div className="subtotal-line"><span>SUBTOTAL</span><strong>{formatPrice(subtotal)}</strong></div><p className="font-mono tiny muted">DELIVERY COST CONFIRMED AFTER ADDRESS REVIEW.</p></aside></div></main>
}

export function InfoPage({ title }: { title: string }) {
  return <main className="utility-page section-shell"><span className="section-index font-mono tiny">IZY / INFORMATION</span><h1>{title.toUpperCase()}.</h1><div className="utility-card"><h2>GOOD TO KNOW.</h2><p>We're still putting the details together. For questions about orders, sizing, or collaborations, reach out through our social channels.</p><a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-link">FIND US ON INSTAGRAM <ArrowUpRight size={16} /></a></div><Link to="/" className="back-link font-mono tiny"><ArrowLeft size={14} /> BACK HOME</Link></main>
}
