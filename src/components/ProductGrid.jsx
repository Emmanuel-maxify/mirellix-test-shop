import { useMemo, useState } from 'react'
import { CATEGORIES, PRODUCTS } from '../data/products.js'
import ProductCard from './ProductCard.jsx'

export default function ProductGrid({ onQuickView }) {
  const [category, setCategory] = useState('All')
  const visible = useMemo(
    () => (category === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === category)),
    [category],
  )
  return (
    <section id="products" className="shop" aria-label="Products">
      <div className="shop-head">
        <h2>The sample shelves</h2>
        <div className="filters" role="group" aria-label="Filter products by category">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              className={c === category ? 'chip active' : 'chip'}
              aria-pressed={c === category}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      {visible.length === 0 ? (
        <div className="empty">
          <h3>Nothing on this shelf</h3>
          <p>No sample products match this category yet. Try another shelf.</p>
          <button type="button" className="btn btn-dark" onClick={() => setCategory('All')}>Show everything</button>
        </div>
      ) : (
        <div className="grid">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} onQuickView={onQuickView} />
          ))}
        </div>
      )}
    </section>
  )
}
