import { formatNGN } from '../lib/money.js'

export default function OrderConfirmation({ order, onContinue }) {
  if (!order) return null
  return (
    <section className="confirm" aria-label="Order confirmation">
      <p className="confirm-badge" aria-hidden="true">✓</p>
      <h1>Order placed — thank you, {order.customer.name.split(' ')[0]}.</h1>
      <p>
        This is a <strong>test order</strong>. No payment was taken and nothing will be delivered —
        but the order was generated, totalled and saved in this browser exactly as a live shop would.
      </p>
      <div className="confirm-card">
        <p className="row"><span>Order ID</span><strong>{order.id}</strong></p>
        <p className="row"><span>Payment</span><strong>{order.payment.method === 'card' ? `Card ···· ${order.payment.last4}` : 'Bank transfer'} — {order.payment.status}</strong></p>
        <p className="row"><span>Payment reference</span><strong>{order.payment.reference}</strong></p>
        <p className="row"><span>Deliver to</span><strong>{order.delivery.address}, {order.delivery.city}, {order.delivery.state} ({order.delivery.zone})</strong></p>
        <ul>
          {order.lines.map((l) => (
            <li key={l.id}><span>{l.name} × {l.qty}</span><strong>{formatNGN(l.lineTotal)}</strong></li>
          ))}
        </ul>
        <p className="row"><span>Subtotal</span><strong>{formatNGN(order.subtotal)}</strong></p>
        <p className="row"><span>Delivery</span><strong>{order.deliveryFee === 0 ? 'FREE' : formatNGN(order.deliveryFee)}</strong></p>
        <p className="row grand"><span>Total</span><strong>{formatNGN(order.total)}</strong></p>
        <p className="hint">A confirmation would normally be emailed to {order.customer.email} — in this demo it is shown here only.</p>
      </div>
      <button type="button" className="btn btn-dark" onClick={onContinue}>Continue shopping</button>
    </section>
  )
}
