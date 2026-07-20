import { Link } from 'react-router-dom'

export default function PaymentIncomplete({ orderId }) {
  return (
    <section className="empty-state">
      <span>⏳</span>
      <h1>Payment is not complete</h1>
      <p>This order has not been paid successfully yet.</p>
      <Link className="button" to={`/payment/${orderId}`}>Return to Payment</Link>
    </section>
  )
}
