import { createContext, useContext, useMemo, useState } from 'react'

const CartContext = createContext(null)
const CART_KEY = 'levelup.cart'
const COUPON_KEY = 'levelup.coupon'

export function finalPrice(product) {
  return Number(product?.enOferta && product?.precioOferta != null ? product.precioOferta : product?.precio || 0)
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(window.localStorage.getItem(CART_KEY) || '[]') } catch { return [] }
  })
  const [coupon, setCoupon] = useState(() => window.localStorage.getItem(COUPON_KEY) || '')
  function persist(next) { setItems(next); window.localStorage.setItem(CART_KEY, JSON.stringify(next)) }
  function addToCart(product, quantity = 1) {
    if (Number(product.stock ?? 1) <= 0) return
    const amount = Math.max(1, Math.min(Number(quantity) || 1, Number(product.stock ?? 99)))
    const exists = items.find((item) => Number(item.id) === Number(product.id))
    const next = exists
      ? items.map((item) => Number(item.id) === Number(product.id) ? { ...item, cantidad: Math.min(Number(item.cantidad) + amount, Number(product.stock ?? 99)) } : item)
      : [...items, { ...product, cantidad: amount }]
    persist(next)
  }
  function updateQuantity(id, quantity) {
    const next = items.map((item) => Number(item.id) === Number(id) ? { ...item, cantidad: Math.max(1, Math.min(Number(quantity) || 1, Number(item.stock ?? 99))) } : item)
    persist(next)
  }
  function removeFromCart(id) { persist(items.filter((item) => Number(item.id) !== Number(id))) }
  function clearCart() { persist([]); applyCoupon('') }
  function applyCoupon(code) {
    const normalized = String(code || '').trim().toUpperCase()
    const applied = normalized === 'LEVELUP10' ? normalized : ''
    setCoupon(applied)
    if (applied) window.localStorage.setItem(COUPON_KEY, applied)
    else window.localStorage.removeItem(COUPON_KEY)
    return Boolean(applied)
  }
  const subtotal = items.reduce((sum, item) => sum + finalPrice(item) * Number(item.cantidad), 0)
  const discount = coupon === 'LEVELUP10' ? Math.round(subtotal * 0.1) : 0
  const total = Math.max(0, subtotal - discount)
  const count = items.reduce((sum, item) => sum + Number(item.cantidad), 0)
  const value = useMemo(() => ({ items, coupon, subtotal, discount, total, count, addToCart, updateQuantity, removeFromCart, clearCart, applyCoupon }), [items, coupon, subtotal, discount, total, count])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart debe utilizarse dentro de CartProvider')
  return context
}
