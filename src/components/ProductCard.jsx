import { formatNGN } from '../lib/money.js'
import { useCart } from '../context/CartContext.jsx'

export default function ProductCard({ product, onQuickView }) {
  const { add, openDrawer } = useCart()
  const out = product.stock <= 0
  return (
    <article className="card">
      <button type="button" className="card-img" onClick={() => onQuickView(product)} aria-label={`Quick view ${product.name}`}>
        <img src={product.image} alt={product.alt} loading="lazy" decoding="async" />
        {out ? <span className="stock-tag out">Out of stock</span> : product.stock <= 5 ? <span className="stock-tag low">Only {product.stock} left</span> : null}
      </button>
      <div className="card-body">
        <p className="card-cat">{product.category}</p>
        <h3>{product.name}</h3>
        <p className="card-blurb">{product.blurb}</p>
        <div className="card-row">
          <strong>{formatNGN(product.price)}</strong>
          <div className="card-actions">
            <button type="button" className="btn btn-ghost" onClick={() => onQuickView(product)}>Quick view</button>
            <button
              type="button"
              className="btn btn-clay"
              disabled={out}
              onClick={() => { add(product); openDrawer() }}
            >
              {out ? 'Unavailable' : 'Add to cart'}
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
