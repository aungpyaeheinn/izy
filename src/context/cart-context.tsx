import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Product } from '../data/products'

export type CartItem = { product: Product; size: string; color: string; quantity: number }
type CartContextValue = {
  items: CartItem[]
  count: number
  subtotal: number
  addItem: (product: Product, size: string, color: string) => void
  changeQuantity: (id: string, size: string, color: string, delta: number) => void
  removeItem: (id: string, size: string, color: string) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)
const STORAGE_KEY = 'afterhours-cart-v1'

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') as CartItem[] } catch { return [] }
  })
  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)) }, [items])

  const value = useMemo<CartContextValue>(() => ({
    items,
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal: items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    addItem: (product, size, color) => setItems(current => {
      const found = current.find(item => item.product.id === product.id && item.size === size && item.color === color)
      return found
        ? current.map(item => item === found ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { product, size, color, quantity: 1 }]
    }),
    changeQuantity: (id, size, color, delta) => setItems(current => current
      .map(item => item.product.id === id && item.size === size && item.color === color ? { ...item, quantity: item.quantity + delta } : item)
      .filter(item => item.quantity > 0)),
    removeItem: (id, size, color) => setItems(current => current.filter(item => !(item.product.id === id && item.size === size && item.color === color))),
    clearCart: () => setItems([]),
  }), [items])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider')
  return context
}
