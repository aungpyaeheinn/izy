import { useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { SiteHeader } from './components/site-header'
import { CartDrawer } from './components/cart-drawer'
import { SiteFooter } from './components/site-footer'
import { HomePage } from './pages/home-page'
import { ShopPage } from './pages/shop-page'
import { ProductPage } from './pages/product-page'
import { AccountPage, CheckoutPage, InfoPage } from './pages/utility-pages'
import { AdminPage } from './pages/admin-page'

function ScrollToTop() {
  const location = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [location.pathname, location.search])
  return null
}

export default function App() {
  const [cartOpen, setCartOpen] = useState(false)
  return <>
    <ScrollToTop />
    <SiteHeader onCartOpen={() => setCartOpen(true)} />
    <Routes>
      <Route path="/admin" element={<AdminPage />} />
      <Route path="/" element={<HomePage />} />
      <Route path="/shop" element={<ShopPage />} />
      <Route path="/collections/:category" element={<CollectionRoute />} />
      <Route path="/product/:id" element={<ProductPage onCartOpen={() => setCartOpen(true)} />} />
      <Route path="/account" element={<AccountPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/about" element={<InfoPage title="Our point of view" />} />
      <Route path="/shipping" element={<InfoPage title="Shipping and returns" />} />
      <Route path="/contact" element={<InfoPage title="Contact" />} />
      <Route path="/faq" element={<InfoPage title="Frequently asked questions" />} />
      <Route path="*" element={<InfoPage title="Page not found" />} />
    </Routes>
    <SiteFooter />
    <CartDrawer open={cartOpen} onOpenChange={setCartOpen} />
  </>
}

function CollectionRoute() {
  const location = useLocation()
  const segment = location.pathname.split('/').pop()?.toUpperCase() || ''
  const allowed = ['TOPS', 'OUTERWEAR', 'BOTTOMS', 'ACCESSORIES'] as const
  const category = allowed.find(item => item === segment)
  return <ShopPage category={category} />
}
