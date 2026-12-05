// All shop content lives here — products, categories, delivery zones.
// Kasa Living is a FICTIONAL test brand. Every product is a sample product.

export const SHOP = {
  name: 'Kasa Living',
  tagline: 'Homes that hold you.',
  notice:
    'TEST SHOP — Kasa Living is a fictional demo built by Mirellix Digital Studio. Sample products only, payments are simulated, no real orders are taken.',
}

export const CATEGORIES = ['All', 'Living', 'Dining', 'Bedroom', 'Lighting', 'Decor']

const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`

export const PRODUCTS = [
  {
    id: 'aso-oke-throw',
    name: 'Aso-Oke Stripe Throw',
    category: 'Living',
    price: 38500,
    stock: 12,
    blurb: 'Hand-loomed cotton throw in clay and ochre stripes, woven for slow evenings.',
    image: img('photo-1586023492125-27b2c045efd7'),
    alt: 'Armchair draped with a woven striped throw in a warm living room',
  },
  {
    id: 'benin-bronze-lamp',
    name: 'Benin Bronze Table Lamp',
    category: 'Lighting',
    price: 86500,
    stock: 5,
    blurb: 'Cast-metal lamp with a linen shade. Warm light, serious weight, zero glare.',
    image: img('photo-1507473885765-e6ed057f782c'),
    alt: 'Table lamp with a warm glowing shade on a side table',
  },
  {
    id: 'raffia-basket-duo',
    name: 'Raffia Basket Duo',
    category: 'Decor',
    price: 24000,
    stock: 20,
    blurb: 'Two nested raffia baskets for blankets, plants and the things with no home.',
    image: img('photo-1595428774223-ef52624120d2'),
    alt: 'Woven raffia storage baskets beside a plant',
  },
  {
    id: 'iroko-side-stool',
    name: 'Iroko Side Stool',
    category: 'Living',
    price: 54000,
    stock: 0,
    blurb: 'Solid iroko stool that doubles as a side table. Back in the workshop soon.',
    image: img('photo-1533090481720-856c6ea3c425'),
    alt: 'Wooden stool used as a side table with a book and cup on it',
  },
  {
    id: 'stoneware-dinner-set',
    name: 'Stoneware Dinner Set · 12 pc',
    category: 'Dining',
    price: 72000,
    stock: 8,
    blurb: 'Speckled stoneware plates and bowls, glazed in sand. Dishwasher-brave.',
    image: img('photo-1603199506016-b9a594b593c0'),
    alt: 'Stacked speckled stoneware plates and bowls on a dining table',
  },
  {
    id: 'adire-cushion-pair',
    name: 'Adire Cushion Pair',
    category: 'Decor',
    price: 29500,
    stock: 15,
    blurb: 'Indigo adire-dyed cushion covers with plump fibre inserts. Sold as a pair.',
    image: img('photo-1584100936595-c0654b55a2e2'),
    alt: 'Indigo patterned cushions arranged on a sofa',
  },
  {
    id: 'teak-dining-chair',
    name: 'Teak Dining Chair',
    category: 'Dining',
    price: 98000,
    stock: 6,
    blurb: 'Steam-bent teak frame, woven cane back. Built to be argued over at dinner.',
    image: img('photo-1503602642458-232111445657'),
    alt: 'Minimal wooden dining chair against a plain wall',
  },
  {
    id: 'linen-duvet-set',
    name: 'Washed Linen Duvet Set',
    category: 'Bedroom',
    price: 64000,
    stock: 9,
    blurb: 'Stonewashed linen in warm white. Gets softer every wash, sleeps cool.',
    image: img('photo-1522771739844-6a9f6d5f14af'),
    alt: 'Bed dressed in rumpled warm-white linen bedding',
  },
  {
    id: 'terracotta-vase-trio',
    name: 'Terracotta Vase Trio',
    category: 'Decor',
    price: 18750,
    stock: 25,
    blurb: 'Three hand-thrown terracotta vases in graduating heights, unglazed outside.',
    image: img('photo-1578500494198-246f612d3b3d'),
    alt: 'Three terracotta vases of different heights on a shelf',
  },
  {
    id: 'boucle-lounge-chair',
    name: 'Bouclé Lounge Chair',
    category: 'Living',
    price: 185000,
    stock: 3,
    blurb: 'The big one. Deep bouclé seat on a dark wood frame — free delivery territory.',
    image: img('photo-1592078615290-033ee584e267'),
    alt: 'Cream boucle lounge chair in a bright room',
  },
]

export const DELIVERY_ZONES = [
  { id: 'lagos', label: 'Lagos', fee: 5000 },
  { id: 'abuja', label: 'Abuja (FCT)', fee: 8500 },
  { id: 'other', label: 'Other states', fee: 12000 },
]

export const FREE_DELIVERY_THRESHOLD = 150000

export const TEST_CARD = {
  number: '4084084084084081',
  display: '4084 0840 8408 4081',
  declineSuffix: '0002',
}

export const TEST_TRANSFER = {
  bank: 'Test Bank (Demo)',
  accountName: 'Kasa Living — TEST ACCOUNT',
  accountNumber: '0000000000',
}
