import { DELIVERY_ZONES, FREE_DELIVERY_THRESHOLD, TEST_CARD } from '../data/products.js'

// ---- Totals -------------------------------------------------------------
export function deliveryFee(subtotal, zoneId) {
  if (!subtotal || subtotal <= 0) return 0
  if (subtotal >= FREE_DELIVERY_THRESHOLD) return 0
  const zone = DELIVERY_ZONES.find((z) => z.id === zoneId)
  return zone ? zone.fee : 0
}

export function orderTotals(subtotal, zoneId) {
  const fee = deliveryFee(subtotal, zoneId)
  return { subtotal, deliveryFee: fee, total: subtotal + fee }
}

// ---- Checkout form validation ------------------------------------------
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
// Nigerian mobile: 0 + (70|80|81|90|91|...) style — 0[789][01] + 8 digits, or +234 form.
const PHONE_RE = /^(\+234|0)[789][01]\d{8}$/

export function validateCheckout(values) {
  const errors = {}
  const v = (k) => (values[k] || '').trim()
  if (v('name').length < 2) errors.name = 'Enter your full name.'
  if (!EMAIL_RE.test(v('email'))) errors.email = 'Enter a valid email address.'
  if (!PHONE_RE.test(v('phone').replace(/[\s-]/g, '')))
    errors.phone = 'Enter a Nigerian phone number, e.g. 0803 000 0000 or +234 803 000 0000.'
  if (v('address').length < 6) errors.address = 'Enter your delivery address.'
  if (v('city').length < 2) errors.city = 'Enter your city.'
  if (v('state').length < 2) errors.state = 'Enter your state.'
  if (!values.zone) errors.zone = 'Choose a delivery zone.'
  return errors
}

// ---- Test-mode payment ---------------------------------------------------
export function validateCard(card, now = new Date()) {
  const errors = {}
  const digits = (card.number || '').replace(/\D/g, '')
  if (digits.length !== 16) errors.number = 'Enter the 16-digit test card number.'
  const m = (card.expiry || '').match(/^(\d{2})\/(\d{2})$/)
  if (!m) {
    errors.expiry = 'Use MM/YY format.'
  } else {
    const month = Number(m[1])
    const year = 2000 + Number(m[2])
    const endOfMonth = new Date(year, month, 0, 23, 59, 59)
    if (month < 1 || month > 12) errors.expiry = 'Enter a valid month (01–12).'
    else if (endOfMonth < now) errors.expiry = 'This (test) card has expired — use a future date.'
  }
  if (!/^\d{3}$/.test((card.cvv || '').trim())) errors.cvv = 'Enter the 3-digit CVV.'
  return errors
}

// Simulated processor. Resolves — never touches a real gateway, key or network.
// Success: the documented test card. Decline: any number ending in 0002.
export function simulateCardPayment(card) {
  const digits = (card.number || '').replace(/\D/g, '')
  const validation = validateCard(card)
  if (Object.keys(validation).length > 0) {
    return { ok: false, reason: 'validation', errors: validation }
  }
  if (digits.endsWith(TEST_CARD.declineSuffix)) {
    return { ok: false, reason: 'declined', message: 'Test decline: your (simulated) bank declined this card. Check the number or try bank transfer.' }
  }
  if (digits !== TEST_CARD.number) {
    return {
      ok: false,
      reason: 'validation',
      errors: { number: `Test mode only accepts the demo card ${TEST_CARD.display} (or any number ending 0002 to simulate a decline).` },
    }
  }
  return { ok: true, reference: 'TEST-' + Math.random().toString(36).slice(2, 10).toUpperCase() }
}

export function makeOrderId(date = new Date()) {
  const stamp = date.toISOString().slice(0, 10).replace(/-/g, '')
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase()
  return `KASA-${stamp}-${rand}`
}

export function formatCardNumber(value) {
  return (value || '').replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ')
}
