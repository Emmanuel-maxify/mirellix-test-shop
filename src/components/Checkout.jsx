import { useMemo, useState } from 'react'
import { DELIVERY_ZONES, PRODUCTS, TEST_CARD, TEST_TRANSFER, FREE_DELIVERY_THRESHOLD } from '../data/products.js'
import { formatNGN } from '../lib/money.js'
import { pricedLines } from '../lib/cart.js'
import { formatCardNumber, makeOrderId, orderTotals, simulateCardPayment, validateCard, validateCheckout } from '../lib/shop.js'
import { useCart } from '../context/CartContext.jsx'

const FIELDS = [
  { key: 'name', label: 'Full name', autoComplete: 'name', placeholder: 'Adaeze Okafor' },
  { key: 'email', label: 'Email address', type: 'email', autoComplete: 'email', placeholder: 'you@example.com' },
  { key: 'phone', label: 'Phone (Nigerian)', type: 'tel', autoComplete: 'tel', placeholder: '0803 000 0000' },
  { key: 'address', label: 'Delivery address', autoComplete: 'street-address', placeholder: '12 Adeola Odeku Street' },
  { key: 'city', label: 'City', autoComplete: 'address-level2', placeholder: 'Lagos' },
  { key: 'state', label: 'State', autoComplete: 'address-level1', placeholder: 'Lagos State' },
]

export default function Checkout({ onComplete, onBack }) {
  const { items, subtotal, clear } = useCart()
  const lines = useMemo(() => pricedLines(items, PRODUCTS), [items])
  const [values, setValues] = useState({ name: '', email: '', phone: '', address: '', city: '', state: '', zone: 'lagos' })
  const [errors, setErrors] = useState({})
  const [step, setStep] = useState('details') // details -> payment
  const [method, setMethod] = useState('card')
  const [card, setCard] = useState({ number: '', expiry: '', cvv: '' })
  const [cardErrors, setCardErrors] = useState({})
  const [payError, setPayError] = useState('')
  const [processing, setProcessing] = useState(false)

  const totals = orderTotals(subtotal, values.zone)

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    setErrors((err) => ({ ...err, [k]: undefined }))
  }

  function submitDetails(e) {
    e.preventDefault()
    const errs = validateCheckout(values)
    setErrors(errs)
    if (Object.keys(errs).length === 0) setStep('payment')
  }

  function finishOrder(payment) {
    const order = {
      id: makeOrderId(),
      placedAt: new Date().toISOString(),
      customer: { name: values.name.trim(), email: values.email.trim(), phone: values.phone.trim() },
      delivery: {
        address: values.address.trim(),
        city: values.city.trim(),
        state: values.state.trim(),
        zone: DELIVERY_ZONES.find((z) => z.id === values.zone)?.label || values.zone,
      },
      lines: lines.map(({ product, qty, lineTotal }) => ({
        id: product.id, name: product.name, price: product.price, qty, lineTotal,
      })),
      subtotal: totals.subtotal,
      deliveryFee: totals.deliveryFee,
      total: totals.total,
      payment,
      testMode: true,
    }
    try {
      const key = 'kasa-test-shop-orders-v1'
      const prev = JSON.parse(localStorage.getItem(key) || '[]')
      localStorage.setItem(key, JSON.stringify([...prev, order]))
    } catch { /* order still completes for the session */ }
    clear()
    onComplete(order)
  }

  function payWithCard(e) {
    e.preventDefault()
    setPayError('')
    const errs = validateCard(card)
    setCardErrors(errs)
    if (Object.keys(errs).length > 0) return
    setProcessing(true)
    setTimeout(() => {
      const result = simulateCardPayment(card)
      setProcessing(false)
      if (!result.ok) {
        if (result.errors) setCardErrors(result.errors)
        setPayError(result.message || 'Payment failed in test mode. Check the card details and try again.')
        return
      }
      finishOrder({ method: 'card', status: 'Paid (test mode)', reference: result.reference, last4: card.number.replace(/\D/g, '').slice(-4) })
    }, 1500)
  }

  if (lines.length === 0) {
    return (
      <section className="checkout">
        <div className="empty">
          <h2>Nothing to check out</h2>
          <p>Your cart is empty, so there is no order to place in this demo.</p>
          <button type="button" className="btn btn-dark" onClick={onBack}>Back to the shop</button>
        </div>
      </section>
    )
  }

  return (
    <section className="checkout" aria-label="Checkout">
      <button type="button" className="back" onClick={onBack}>← Continue shopping</button>
      <h1>Checkout <span className="demo-pill">TEST MODE</span></h1>
      <div className="checkout-grid">
        <div>
          {step === 'details' ? (
            <form noValidate onSubmit={submitDetails} className="form" aria-label="Delivery details">
              <h2>1 · Delivery details</h2>
              {FIELDS.map((f) => (
                <div className="field" key={f.key}>
                  <label htmlFor={`co-${f.key}`}>{f.label}</label>
                  <input
                    id={`co-${f.key}`}
                    type={f.type || 'text'}
                    autoComplete={f.autoComplete}
                    placeholder={f.placeholder}
                    value={values[f.key]}
                    onChange={set(f.key)}
                    aria-invalid={Boolean(errors[f.key])}
                    aria-describedby={errors[f.key] ? `err-${f.key}` : undefined}
                  />
                  {errors[f.key] ? <p className="err" id={`err-${f.key}`} role="alert">{errors[f.key]}</p> : null}
                </div>
              ))}
              <div className="field">
                <label htmlFor="co-zone">Delivery zone</label>
                <select id="co-zone" value={values.zone} onChange={set('zone')} aria-invalid={Boolean(errors.zone)}>
                  {DELIVERY_ZONES.map((z) => (
                    <option key={z.id} value={z.id}>{z.label} — {totals.subtotal >= FREE_DELIVERY_THRESHOLD ? 'FREE for this order' : formatNGN(z.fee)}</option>
                  ))}
                </select>
                {errors.zone ? <p className="err" id="err-zone" role="alert">{errors.zone}</p> : null}
              </div>
              <button type="submit" className="btn btn-clay wide">Continue to payment</button>
            </form>
          ) : (
            <div className="form" aria-label="Payment">
              <h2>2 · Payment <span className="demo-pill">TEST MODE ONLY</span></h2>
              <p className="hint">
                No real payment is taken and no card data leaves your browser.
                Use the test card <strong>{TEST_CARD.display}</strong>, any future expiry, any 3-digit CVV.
                A number ending <strong>0002</strong> simulates a decline.
              </p>
              <div className="methods" role="radiogroup" aria-label="Payment method">
                <button type="button" role="radio" aria-checked={method === 'card'} className={method === 'card' ? 'method active' : 'method'} onClick={() => setMethod('card')}>Card (test)</button>
                <button type="button" role="radio" aria-checked={method === 'transfer'} className={method === 'transfer' ? 'method active' : 'method'} onClick={() => setMethod('transfer')}>Bank transfer (test)</button>
              </div>
              {payError ? <p className="pay-error" role="alert">{payError}</p> : null}
              {method === 'card' ? (
                <form noValidate onSubmit={payWithCard}>
                  <div className="field">
                    <label htmlFor="cc-number">Test card number</label>
                    <input
                      id="cc-number" inputMode="numeric" autoComplete="cc-number" placeholder={TEST_CARD.display}
                      value={card.number}
                      onChange={(e) => { setCard((c) => ({ ...c, number: formatCardNumber(e.target.value) })); setCardErrors((x) => ({ ...x, number: undefined })) }}
                      aria-invalid={Boolean(cardErrors.number)} aria-describedby={cardErrors.number ? 'err-cc-number' : undefined}
                    />
                    {cardErrors.number ? <p className="err" id="err-cc-number" role="alert">{cardErrors.number}</p> : null}
                  </div>
                  <div className="two">
                    <div className="field">
                      <label htmlFor="cc-expiry">Expiry (MM/YY)</label>
                      <input id="cc-expiry" inputMode="numeric" placeholder="12/28" value={card.expiry}
                        onChange={(e) => setCard((c) => ({ ...c, expiry: e.target.value }))}
                        aria-invalid={Boolean(cardErrors.expiry)} aria-describedby={cardErrors.expiry ? 'err-cc-expiry' : undefined} />
                      {cardErrors.expiry ? <p className="err" id="err-cc-expiry" role="alert">{cardErrors.expiry}</p> : null}
                    </div>
                    <div className="field">
                      <label htmlFor="cc-cvv">CVV</label>
                      <input id="cc-cvv" inputMode="numeric" placeholder="123" value={card.cvv}
                        onChange={(e) => setCard((c) => ({ ...c, cvv: e.target.value.replace(/\D/g, '').slice(0, 3) }))}
                        aria-invalid={Boolean(cardErrors.cvv)} aria-describedby={cardErrors.cvv ? 'err-cc-cvv' : undefined} />
                      {cardErrors.cvv ? <p className="err" id="err-cc-cvv" role="alert">{cardErrors.cvv}</p> : null}
                    </div>
                  </div>
                  <button type="submit" className="btn btn-clay wide" disabled={processing}>
                    {processing ? 'Processing test payment…' : `Pay ${formatNGN(totals.total)} (test)`}
                  </button>
                </form>
              ) : (
                <div>
                  <div className="transfer-box">
                    <p><strong>Bank:</strong> {TEST_TRANSFER.bank}</p>
                    <p><strong>Account name:</strong> {TEST_TRANSFER.accountName}</p>
                    <p><strong>Account number:</strong> {TEST_TRANSFER.accountNumber}</p>
                    <p><strong>Amount:</strong> {formatNGN(totals.total)}</p>
                    <p className="hint">Demo instructions only — do not send real money to this account.</p>
                  </div>
                  <button
                    type="button" className="btn btn-clay wide" disabled={processing}
                    onClick={() => { setProcessing(true); setTimeout(() => { setProcessing(false); finishOrder({ method: 'transfer', status: 'Pending verification (test mode)', reference: 'TEST-TRANSFER' }) }, 600) }}
                  >
                    {processing ? 'Recording…' : "I've sent it — complete order"}
                  </button>
                </div>
              )}
              <button type="button" className="back small" onClick={() => setStep('details')}>← Back to delivery details</button>
            </div>
          )}
        </div>
        <aside className="summary" aria-label="Order summary">
          <h2>Order summary</h2>
          <ul>
            {lines.map(({ product, qty, lineTotal }) => (
              <li key={product.id}><span>{product.name} × {qty}</span><strong>{formatNGN(lineTotal)}</strong></li>
            ))}
          </ul>
          <p className="row"><span>Subtotal</span><strong>{formatNGN(totals.subtotal)}</strong></p>
          <p className="row"><span>Delivery ({DELIVERY_ZONES.find((z) => z.id === values.zone)?.label})</span><strong>{totals.deliveryFee === 0 ? 'FREE' : formatNGN(totals.deliveryFee)}</strong></p>
          <p className="row grand"><span>Total</span><strong>{formatNGN(totals.total)}</strong></p>
          <p className="hint">Delivering to {values.name || '—'}{values.city ? `, ${values.city}` : ''}. Test order only.</p>
        </aside>
      </div>
    </section>
  )
}
