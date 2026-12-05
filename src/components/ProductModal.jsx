import { useRef, useState } from 'react'
import { formatNGN } from '../lib/money.js'
import { useCart } from '../context/CartContext.jsx'
import { useOverlay } from '../lib/useOverlay.js'

export default function ProductModal({ product, onClose }) {
  const { add, openDrawer, qtyOf } = useCart()
  const [qty, setQtyLocal] = useState(1)
  const ref = useRef(null)
  useOverlay(onClose, ref)
  if (!product) return null
  const out = product.stock <= 0
  const inCart = qtyOf(product.id)
  const maxAdd = Math.max(product.stock - inCart, 0)

  return (
    <div className="scrim" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={`${product.name} quick view`}
        ref={ref}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="x" onClick={onClose} aria-label="Close quick view">×</button>
        <img src={product.image} alt={product.alt} />
        <div className="modal-body">
          <p className="card-cat">{product.category} · Sample product</p>
          <h2>{product.name}</h2>
          <p>{product.blurb}</p>
          <p className="modal-price">{formatNGN(product.price)}</p>
          <p className="stock-line" aria-live="polite">
            {out ? 'Out of stock — cannot be added.' : `${product.stock} in stock${inCart ? ` · ${inCart} already in your cart` : ''}`}
          </p>
          <div className="qty-row">
            <label htmlFor="qv-qty">Quantity</label>
            <div className="stepper">
              <button type="button" onClick={() => setQtyLocal(Math.max(1, qty - 1))} disabled={out || qty <= 1} aria-label="Decrease quantity">−</button>
              <input
                id="qv-qty"
                type="number"
                min="1"
                max={Math.max(maxAdd, 1)}
                value={qty}
                onChange={(e) => setQtyLocal(Math.min(Math.max(1, Number(e.target.value) || 1), Math.max(maxAdd, 1)))}
                disabled={out}
              />
              <button type="button" onClick={() => setQtyLocal(Math.min(maxAdd, qty + 1))} disabled={out || qty >= maxAdd} aria-label="Increase quantity">+</button>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-clay wide"
            disabled={out || maxAdd === 0}
            onClick={() => { add(product, qty); onClose(); openDrawer() }}
          >
            {out ? 'Out of stock' : maxAdd === 0 ? 'All available stock is in your cart' : `Add ${qty} to cart — ${formatNGN(product.price * qty)}`}
          </button>
        </div>
      </div>
    </div>
  )
}
