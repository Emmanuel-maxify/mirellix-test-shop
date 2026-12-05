// Node verification of the shop's pure logic — cart, totals, delivery,
// validation and the simulated payment rules. Run: npm run test:math
import { PRODUCTS, DELIVERY_ZONES, FREE_DELIVERY_THRESHOLD } from '../src/data/products.js'
import { addItem, setQty, removeItem, subtotalOf, cartCount } from '../src/lib/cart.js'
import { deliveryFee, orderTotals, validateCheckout, validateCard, simulateCardPayment } from '../src/lib/shop.js'
import { formatNGN } from '../src/lib/money.js'

let passed = 0
function check(label, actual, expected) {
  const a = JSON.stringify(actual)
  const e = JSON.stringify(expected)
  if (a !== e) {
    console.error(`FAIL ${label}: got ${a}, expected ${e}`)
    process.exitCode = 1
  } else {
    passed++
    console.log(`ok   ${label} = ${a}`)
  }
}

const byId = (id) => PRODUCTS.find((p) => p.id === id)

// --- Cart subtotal: 2 x ₦38,500 throw + 1 x ₦24,000 baskets = ₦101,000
let cart = []
cart = addItem(cart, byId('aso-oke-throw'), 2)
cart = addItem(cart, byId('raffia-basket-duo'), 1)
check('cart count (2+1)', cartCount(cart), 3)
check('subtotal 2x38500 + 1x24000', subtotalOf(cart, PRODUCTS), 101000)

// --- Stock caps: lounge chair stock is 3; adding 10 must cap at 3
let capped = addItem([], byId('boucle-lounge-chair'), 10)
check('stock cap on add (chair stock 3)', capped[0].qty, 3)
capped = setQty(capped, byId('boucle-lounge-chair'), 99)
check('stock cap on setQty (chair stock 3)', capped[0].qty, 3)
capped = setQty(capped, byId('boucle-lounge-chair'), 0)
check('setQty 0 removes line', capped.length, 0)

// --- Out of stock cannot be added (iroko stool, stock 0)
check('out-of-stock add is a no-op', addItem([], byId('iroko-side-stool'), 1).length, 0)

// --- Remove
let two = addItem(addItem([], byId('adire-cushion-pair'), 1), byId('terracotta-vase-trio'), 2)
check('removeItem leaves other lines', removeItem(two, 'adire-cushion-pair').length, 1)

// --- Delivery fees by zone (subtotal ₦101,000, below free threshold)
check('zone fees catalogue', DELIVERY_ZONES.map((z) => z.fee), [5000, 8500, 12000])
check('delivery Lagos @101000', deliveryFee(101000, 'lagos'), 5000)
check('delivery Abuja @101000', deliveryFee(101000, 'abuja'), 8500)
check('delivery Other @101000', deliveryFee(101000, 'other'), 12000)

// --- Totals
check('total Lagos @101000', orderTotals(101000, 'lagos'), { subtotal: 101000, deliveryFee: 5000, total: 106000 })
check('total Abuja @101000', orderTotals(101000, 'abuja').total, 109500)
check('total Other @101000', orderTotals(101000, 'other').total, 113000)

// --- Free delivery threshold ₦150,000
check('free threshold constant', FREE_DELIVERY_THRESHOLD, 150000)
check('just below threshold pays (149999 Lagos)', deliveryFee(149999, 'lagos'), 5000)
check('at threshold is free (150000 Lagos)', deliveryFee(150000, 'lagos'), 0)
check('above threshold is free (200000 Other)', deliveryFee(200000, 'other'), 0)
check('free-delivery total (185000 chair, Lagos)', orderTotals(185000, 'lagos'), { subtotal: 185000, deliveryFee: 0, total: 185000 })
check('empty cart pays no delivery', deliveryFee(0, 'lagos'), 0)

// --- Real basket reaching free delivery: 1 chair ₦185,000 alone
const chairCart = addItem([], byId('boucle-lounge-chair'), 1)
const chairSubtotal = subtotalOf(chairCart, PRODUCTS)
check('chair basket subtotal', chairSubtotal, 185000)
check('chair basket total with free delivery', orderTotals(chairSubtotal, 'abuja').total, 185000)

// --- Money formatting
check('formatNGN 106000', formatNGN(106000), '₦106,000')
check('formatNGN 18750', formatNGN(18750), '₦18,750')

// --- Checkout validation
const good = { name: 'Adaeze Okafor', email: 'ada@example.com', phone: '08030000000', address: '12 Adeola Odeku Street', city: 'Lagos', state: 'Lagos State', zone: 'lagos' }
check('valid checkout form has no errors', Object.keys(validateCheckout(good)).length, 0)
check('+234 phone accepted', Object.keys(validateCheckout({ ...good, phone: '+2348030000000' })).length, 0)
check('bad email rejected', Boolean(validateCheckout({ ...good, email: 'not-an-email' }).email), true)
check('bad phone rejected', Boolean(validateCheckout({ ...good, phone: '12345' }).phone), true)
check('empty address rejected', Boolean(validateCheckout({ ...good, address: '' }).address), true)

// --- Card validation + simulated payment
check('test card validates', Object.keys(validateCard({ number: '4084 0840 8408 4081', expiry: '12/30', cvv: '123' })).length, 0)
check('expired card rejected', Boolean(validateCard({ number: '4084084084084081', expiry: '01/20', cvv: '123' }).expiry), true)
check('short cvv rejected', Boolean(validateCard({ number: '4084084084084081', expiry: '12/30', cvv: '12' }).cvv), true)
check('test card payment succeeds', simulateCardPayment({ number: '4084 0840 8408 4081', expiry: '12/30', cvv: '123' }).ok, true)
check('card ending 0002 declines', simulateCardPayment({ number: '4084 0840 8408 0002', expiry: '12/30', cvv: '123' }).reason, 'declined')
check('unknown card rejected in test mode', simulateCardPayment({ number: '4242 4242 4242 4242', expiry: '12/30', cvv: '123' }).ok, false)

console.log(`\n${passed} checks passed${process.exitCode ? ' (with failures above)' : ''}`)
