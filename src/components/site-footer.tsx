import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-top"><div className="footer-brand-block"><Link to="/" className="footer-wordmark">IZY</Link></div><div className="footer-links"><div><span className="font-mono tiny muted">SHOP</span><Link to="/shop">ALL PRODUCTS</Link><Link to="/collections/tops">TOPS</Link><Link to="/collections/outerwear">OUTERWEAR</Link><Link to="/collections/accessories">ACCESSORIES</Link></div><div><span className="font-mono tiny muted">INFORMATION</span><Link to="/account">ACCOUNT</Link><Link to="/shipping">SHIPPING & RETURNS</Link><Link to="/contact">CONTACT</Link><Link to="/admin">STORE MANAGEMENT</Link><a href="https://instagram.com" target="_blank" rel="noreferrer">INSTAGRAM <ArrowUpRight size={12} /></a></div></div></div>
    <div className="footer-bottom font-mono tiny"><span>© 2026 IZY</span><span>YANGON, MYANMAR</span><span>DESIGNED FOR EVERYDAY.</span></div>
  </footer>
}
