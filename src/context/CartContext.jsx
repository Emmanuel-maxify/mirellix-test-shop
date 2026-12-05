import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { PRODUCTS } from '../data/products.js'
import { addItem, cartCount, removeItem, setQty, subtotalOf } from '../lib/cart.js'

const CartContext = createContext(null)
const STORAGE_KEY = 'kasa-test-shop-cart-v1'

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    // Drop anything that is no longer a real, in-stock product; cap at stock.
    return parsed
      .map((i) => {
        const p = PRODUCTS.find((x) => x.id === i.id)
        if (!p || p.stock <= 0 || !(i.qty > 0)) return null
        return { id: i.id, qty: Math.min(i.qty, p.stock) }
      })
      .filter(Boolean)
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart)
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      /* storage unavailable — cart still works for the session */
    }
  }, [items])

  const value = useMemo(
    () => ({
      items,
      count: cartCount(items),
      subtotal: subtotalOf(items, PRODUCTS),
      drawerOpen,
      openDrawer: () => setDrawerOpen(true),
      closeDrawer: () => setDrawerOpen(false),
      add: (product, qty = 1) => setItems((prev) => addItem(prev, product, qty)),
      setQty: (product, qty) => setItems((prev) => setQty(prev, product, qty)),
      remove: (id) => setItems((prev) => removeItem(prev, id)),
      clear: () => setItems([]),
      qtyOf: (id) => items.find((i) => i.id === id)?.qty || 0,
    }),
    [items, drawerOpen],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
