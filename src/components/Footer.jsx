export default function Footer() {
  return (
    <footer className="footer">
      <section id="how" className="how" aria-label="How this demo works">
        <h2>How this demo works</h2>
        <ol>
          <li><strong>Real cart.</strong> Add, remove, change quantities — stock caps apply and the cart survives a refresh (localStorage).</li>
          <li><strong>Real maths.</strong> Delivery is ₦5,000 Lagos / ₦8,500 Abuja / ₦12,000 other states, and free on subtotals of ₦150,000 or more.</li>
          <li><strong>Real validation.</strong> Checkout checks email, Nigerian phone format and every required field before payment.</li>
          <li><strong>Simulated payment.</strong> Test card 4084 0840 8408 4081 succeeds; a number ending 0002 declines. No real money, ever.</li>
        </ol>
      </section>
      <p className="foot-line">
        Kasa Living is a fictional test shop built by <strong>Mirellix Digital Studio</strong> to demonstrate
        full e-commerce functionality. Sample products, simulated payments, no real orders.
      </p>
      <p className="foot-line">Created by <a href="https://mirellix.vercel.app">Mirellix</a></p>
    </footer>
  )
}
