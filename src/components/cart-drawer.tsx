import * as Dialog from '@radix-ui/react-dialog'
import { ArrowRight, Minus, Plus, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatPrice } from '../data/products'
import { useCart } from '../context/cart-context'

type Props = { open: boolean; onOpenChange: (open: boolean) => void }

export function CartDrawer({ open, onOpenChange }: Props) {
  const { items, subtotal, changeQuantity, removeItem } = useCart()
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay" />
        <Dialog.Content className="cart-drawer">
          <div className="drawer-header"><div><Dialog.Title className="drawer-title">YOUR BAG <span>({items.reduce((n, item) => n + item.quantity, 0)})</span></Dialog.Title><p className="font-mono muted tiny">A FEW GOOD THINGS.</p></div><Dialog.Close asChild><button className="icon-button" aria-label="Close bag"><X /></button></Dialog.Close></div>
          {items.length === 0 ? <div className="empty-cart"><div className="empty-cart-mark">[ 00 ]</div><h3>NOTHING IN HERE. YET.</h3><p>Your next uniform is waiting.</p><Dialog.Close asChild><Link className="button button-dark" to="/shop">EXPLORE THE STORE <ArrowRight size={16} /></Link></Dialog.Close></div> : <>
            <div className="cart-items">{items.map(item => <div className="cart-item" key={`${item.product.id}-${item.size}-${item.color}`}>
              <img src={item.product.image} alt={item.product.name} />
              <div className="cart-item-info"><div className="cart-item-heading"><div><h4>{item.product.name}</h4><p className="font-mono tiny muted">{item.color} / SIZE {item.size}</p></div><strong>{formatPrice(item.product.price * item.quantity)}</strong></div>
                <div className="cart-item-controls"><div className="quantity-control"><button onClick={() => changeQuantity(item.product.id, item.size, item.color, -1)} aria-label="Decrease quantity"><Minus size={12} /></button><span>{item.quantity}</span><button onClick={() => changeQuantity(item.product.id, item.size, item.color, 1)} aria-label="Increase quantity"><Plus size={12} /></button></div><button className="remove-link" onClick={() => removeItem(item.product.id, item.size, item.color)}>REMOVE</button></div>
              </div>
            </div>)}</div>
            <div className="drawer-footer"><div className="subtotal-line"><span>SUBTOTAL</span><strong>{formatPrice(subtotal)}</strong></div><p className="font-mono tiny muted">SHIPPING & TAXES CALCULATED AT CHECKOUT.</p><Link to="/checkout" onClick={() => onOpenChange(false)} className="button button-acid checkout-button">CHECK OUT <ArrowRight size={17} /></Link><p className="font-mono tiny muted center">SECURE CHECKOUT / THANK YOU FOR BEING HERE.</p></div>
          </>}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
