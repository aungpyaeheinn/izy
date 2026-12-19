import { useState, type FormEvent } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ArrowUpRight, Menu, Search, ShoppingBag, X } from 'lucide-react'
import { useCart } from '../context/cart-context'

type Props = { onCartOpen: () => void }

export function SiteHeader({ onCartOpen }: Props) {
  const { count } = useCart()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    navigate(`/shop?q=${encodeURIComponent(query)}`)
    setSearchOpen(false)
    setMobileOpen(false)
  }

  return (
    <>
      <header className="site-header">
        <div className="header-left">
          <button className="icon-button mobile-menu-button" aria-label="Open menu" onClick={() => setMobileOpen(true)}><Menu size={20} /></button>
          <nav className="desktop-nav">
            <NavLink to="/shop">SHOP</NavLink>
          </nav>
        </div>
        <Link to="/" className="wordmark" aria-label="IZY home">IZY</Link>
        <div className="header-actions">
          <button className="header-text-button search-trigger" onClick={() => setSearchOpen(value => !value)}><Search size={16} /> <span>SEARCH</span></button>
          <Link to="/account" className="header-text-button account-link">ACCOUNT</Link>
          <button className="header-text-button cart-trigger" onClick={onCartOpen}><ShoppingBag size={17} /><span>BAG ({count})</span></button>
        </div>
      </header>
      {searchOpen && <form className="search-panel" onSubmit={submitSearch}><Search size={18} /><input autoFocus value={query} onChange={event => setQuery(event.target.value)} placeholder="SEARCH THE STORE" /><button type="submit">SEARCH <ArrowUpRight size={15} /></button><button className="search-close" type="button" onClick={() => setSearchOpen(false)} aria-label="Close search"><X size={18} /></button></form>}
      {mobileOpen && <div className="mobile-menu-overlay"><div className="mobile-menu-top"><Link to="/" className="wordmark" onClick={() => setMobileOpen(false)}>IZY</Link><button className="icon-button" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X /></button></div><nav className="mobile-nav"><Link onClick={() => setMobileOpen(false)} to="/shop">SHOP ALL <ArrowUpRight /></Link><Link onClick={() => setMobileOpen(false)} to="/collections/tops">TOPS <ArrowUpRight /></Link><Link onClick={() => setMobileOpen(false)} to="/collections/outerwear">OUTERWEAR <ArrowUpRight /></Link><Link onClick={() => setMobileOpen(false)} to="/collections/bottoms">BOTTOMS <ArrowUpRight /></Link><Link onClick={() => setMobileOpen(false)} to="/collections/accessories">ACCESSORIES <ArrowUpRight /></Link><Link onClick={() => setMobileOpen(false)} to="/account">ACCOUNT <ArrowUpRight /></Link></nav><div className="mobile-menu-bottom font-mono"><Link onClick={() => setMobileOpen(false)} to="/admin">STORE MANAGEMENT</Link></div></div>}
    </>
  )
}
