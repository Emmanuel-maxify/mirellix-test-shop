import { formatNGN } from '../lib/money.js'
import { FREE_DELIVERY_THRESHOLD, SHOP } from '../data/products.js'

export default function Hero() {
  return (
    <section className="hero">
      <p className="test-banner" role="note">{SHOP.notice}</p>
      <h1>Homes that <em>hold</em> you.</h1>
      <p className="hero-sub">
        Woven, cast, carved and thrown — sample homeware in a fully working test shop.
        Add things, check out, pay with a test card. Nothing is real except the code.
      </p>
      <div className="hero-actions">
        <a className="btn btn-dark" href="#products">Browse the samples</a>
        <span className="hero-note">Free delivery over {formatNGN(FREE_DELIVERY_THRESHOLD)} · Lagos, Abuja &amp; beyond</span>
      </div>
    </section>
  )
}
