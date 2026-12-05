// Pure cart operations. Cart items: { id, qty } — prices always come from
// the product catalogue, never from stored cart data, so totals can't drift.

export function addItem(items, product, qty = 1) {
  if (!product || product.stock <= 0) return items
  const existing = items.find((i) => i.id === product.id)
  if (existing) {
    return items.map((i) =>
      i.id === product.id ? { ...i, qty: Math.min(i.qty + qty, product.stock) } : i,
    )
  }
  return [...items, { id: product.id, qty: Math.min(Math.max(qty, 1), product.stock) }]
}

export function setQty(items, product, qty) {
  if (!product) return items
  if (qty <= 0) return items.filter((i) => i.id !== product.id)
  return items.map((i) => (i.id === product.id ? { ...i, qty: Math.min(qty, product.stock) } : i))
}

export function removeItem(items, id) {
  return items.filter((i) => i.id !== id)
}

export function cartCount(items) {
  return items.reduce((sum, i) => sum + i.qty, 0)
}

// Expand { id, qty } rows into priced lines using the catalogue.
export function pricedLines(items, products) {
  return items
    .map((i) => {
      const product = products.find((p) => p.id === i.id)
      if (!product) return null
      return { product, qty: i.qty, lineTotal: product.price * i.qty }
    })
    .filter(Boolean)
}

export function subtotalOf(items, products) {
  return pricedLines(items, products).reduce((sum, l) => sum + l.lineTotal, 0)
}
