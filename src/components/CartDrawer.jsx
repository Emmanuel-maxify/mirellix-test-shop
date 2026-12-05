import { useRef } from 'react'
import { PRODUCTS, FREE_DELIVERY_THRESHOLD } from '../data/products.js'
import { formatNGN } from '../lib/money.js'
import { pricedLines } from '../lib/cart.js'
import { useCart } from '../context/CartContext.jsx'
import { useOverlay } from '../lib/useOverlay.js'

export default function CartDrawer({ onCheckout }) {
  const { items, subtotal, drawerOpen, closeDrawer, setQty, remove } = useCart()
  const ref = useRef(null)
  useOverlay(closeDrawer, ref)
  if (!drawerOpen) return null
  const lines = pricedLines(items, PRODUCTS)
  const away = FREE_DELIVERY_THRESHOLD - subtotal

  return (
    <div className="scrim" onClick={closeDrawer}>
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="Shopping cart" ref={ref} onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <h2>Your cart</h2>
          <button type="button" className="x" onClick={closeDrawer} aria-label="Close cart">×</button>
        </div>
        {lines.length === 0 ? (
          <div className="empty">
            <h3>Your cart is empty</h3>
            <p>Add a sample or two — the checkout demo needs something to work with.</p>
            <button type="button" className="btn btn-dark" onClick={closeDrawer}>Keep browsing</button>
          </div>
        ) : (
          <>
            <p className="free-note" aria-live="polite">
              {away > 0
                ? `Add ${formatNGN(away)} more for FREE delivery.`
                : 'You have FREE delivery on this order.'}
            </p>
            <ul className="lines">
              {lines.map(({ product, qty, lineTotal }) => (
                <li key={product.id} className="line">
                  <img src={product.image} alt="" width="64" height="64" />
                  <div className="line-main">
                    <strong>{product.name}</strong>
                    <span>{formatNGN(product.price)} each</span>
                    <div className="stepper small">
                      <button type="button" onClick={() => setQty(product, qty - 1)} aria-label={`Decrease quantity of ${product.name}`}>−</button>
                      <span aria-label={`Quantity: ${qty}`}>{qty}</span>
                      <button type="button" onClick={() => setQty(product, qty + 1)} disabled={qty >= product.stock} aria-label={`Increase quantity of ${product.name}`}>+</button>
                    </div>
                    {qty >= product.stock ? <span className="cap">Max stock reached</span> : null}
                  </div>
                  <div className="line-side">
                    <strong>{formatNGN(lineTotal)}</strong>
                    <button type="button" className="remove" onClick={() => remove(product.id)}>Remove</button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="drawer-foot">
              <p className="row"><span>Subtotal</span><strong>{formatNGN(subtotal)}</strong></p>
              <p className="hint">Delivery is calculated at checkout by zone — free over {formatNGN(FREE_DELIVERY_THRESHOLD)}.</p>
              <button type="button" className="btn btn-clay wide" onClick={onCheckout}>Go to checkout</button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
