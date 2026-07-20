import { Link } from 'react-router-dom'

const formatMoney = (amount) => new Intl.NumberFormat('en-US', {
  style: 'currency', currency: 'USD',
}).format(Number(amount) || 0)

const formatDate = (date) => date
  ? new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' }).format(new Date(date))
  : '—'

function OrderCard({ order, onDelete }) {
  return (
    <article className="order-card">
      <div className="order-card__top">
        <div>
          <h2>{order.customerName}</h2>
          <p>{order.email || 'No email provided'}</p>
        </div>
        <span className={`status status--${(order.status || 'pending').toLowerCase()}`}>{order.status || 'Pending'}</span>
      </div>
      <dl className="order-card__details">
        <div><dt>Phone</dt><dd>{order.phone || '—'}</dd></div>
        <div><dt>Total</dt><dd className="order-card__amount">{formatMoney(order.totalAmount)}</dd></div>
        <div><dt>Created</dt><dd>{formatDate(order.createdAt)}</dd></div>
      </dl>
      <div className="order-card__actions">
        <Link className="button button--secondary" to={`/orders/edit/${order._id}`}>Edit</Link>
        <button className="button button--danger" type="button" onClick={() => onDelete(order)}>Delete</button>
      </div>
    </article>
  )
}

export default OrderCard
