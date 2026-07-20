import { Link } from 'react-router-dom'
import { formatCurrency, getId } from '../../utils/formatters'

export default function OrderSummary({ items, total }) {
  return (
    <aside className="summary">
      <h2>Your order</h2>
      {items.map((item) => (
        <div className="summary-row" key={getId(item)}>
          <span>{item.name} × {item.quantity}</span>
          <strong>{formatCurrency(item.price * item.quantity)}</strong>
        </div>
      ))}
      <div className="summary-row total">
        <span>Estimated total</span>
        <strong>{formatCurrency(total)}</strong>
      </div>
      <Link to="/cart">← Back to cart</Link>
    </aside>
  )
}
