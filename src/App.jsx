import { useCallback, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import ProductGrid from './components/ProductGrid.jsx'
import ProductModal from './components/ProductModal.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import Checkout from './components/Checkout.jsx'
import OrderConfirmation from './components/OrderConfirmation.jsx'
import Footer from './components/Footer.jsx'
import { useCart } from './context/CartContext.jsx'

export default function App() {
  const [view, setView] = useState('shop') // shop | checkout | confirmation
  const [quickView, setQuickView] = useState(null)
  const [order, setOrder] = useState(null)
  const { closeDrawer, drawerOpen } = useCart()

  const goShop = useCallback(() => { setView('shop'); window.scrollTo({ top: 0 }) }, [])
  const goCheckout = useCallback(() => { closeDrawer(); setView('checkout'); window.scrollTo({ top: 0 }) }, [closeDrawer])
  const complete = useCallback((o) => { setOrder(o); setView('confirmation'); window.scrollTo({ top: 0 }) }, [])

  return (
    <>
      <a className="skip" href="#main">Skip to main content</a>
      <Navbar onHome={goShop} />
      <main id="main">
        {view === 'shop' && (
          <>
            <Hero />
            <ProductGrid onQuickView={setQuickView} />
          </>
        )}
        {view === 'checkout' && <Checkout onComplete={complete} onBack={goShop} />}
        {view === 'confirmation' && <OrderConfirmation order={order} onContinue={goShop} />}
      </main>
      <Footer />
      {quickView && <ProductModal product={quickView} onClose={() => setQuickView(null)} />}
      {drawerOpen && <CartDrawer onCheckout={goCheckout} />}
    </>
  )
}
