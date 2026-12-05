import { SHOP } from '../data/products.js'
import { useCart } from '../context/CartContext.jsx'

export default function Navbar({ onHome }) {
  const { count, openDrawer } = useCart()
  return (
    <header className="nav">
      <a className="brand" href="#" onClick={(e) => { e.preventDefault(); onHome() }}>
        <span className="brand-mark" aria-hidden="true">K</span>
        <span>
          {SHOP.name}
          <small>TEST SHOP · DEMO</small>
        </span>
      </a>
      <nav aria-label="Shop">
        <a href="#products">Shop</a>
        <a href="#how">How this demo works</a>
      </nav>
      <button type="button" className="cart-btn" onClick={openDrawer} aria-label={`Open cart, ${count} items`}>
        Cart <span className="cart-count" aria-hidden="true">{count}</span>
      </button>
    </header>
  )
}
