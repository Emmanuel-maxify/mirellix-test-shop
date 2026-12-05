# Kasa Living — Mirellix Test Shop (DEMO)

A **fictional test/demo shop** built by Mirellix Digital Studio to prove that
Mirellix builds go beyond UI: real cart, delivery and checkout logic.

- **Not a real business.** Kasa Living does not exist; all products are samples.
- **No real payments.** Checkout is TEST MODE only. No payment keys, no real
  money moves. Test card `4084 0840 8408 4081`, any future expiry, any 3-digit
  CVV succeeds. A card number ending `0002` simulates a decline.
- Orders are saved only in the visitor's own browser (`localStorage`).

## Run

```bash
npm install
npm run dev
npm run build      # production build
npm run test:math  # Node checks of cart / delivery / total maths
```

## Structure

- `src/data/products.js` — all products, categories, delivery zones (centralised content)
- `src/lib/` — pure logic: money formatting, cart operations, totals, validation, payment simulation
- `src/context/CartContext.jsx` — cart state + localStorage persistence
- `src/components/` — one component per section (Navbar, Hero, ProductGrid, ProductCard, ProductModal, CartDrawer, Checkout, OrderConfirmation, Footer)
- `src/styles.css` — plain modern CSS, no framework
