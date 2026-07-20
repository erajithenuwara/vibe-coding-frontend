import { formatCurrency, formatDate, orderTotal } from '../../utils/formatters'

export default function OrderDetails({ order, orderId }) {
  return (
    <div className="order-panel">
      <h2>Order details</h2>
      <dl>
        <div><dt>Order ID</dt><dd>{orderId}</dd></div>
        <div><dt>Payment reference</dt><dd>{order.paymentReference ?? '—'}</dd></div>
        <div><dt>Order status</dt><dd>{order.orderStatus ?? order.status ?? 'Confirmed'}</dd></div>
        <div><dt>Created</dt><dd>{formatDate(order.createdAt)}</dd></div>
      </dl>

      <h3>Items</h3>
      {order.items?.map((item, index) => {
        const product = item.product ?? item.productId ?? item
        const price = item.unitPrice ?? product.price ?? item.price

        return (
          <div className="order-item" key={product._id ?? item.productId ?? index}>
            <span>{product.name ?? item.name ?? 'Product'} × {item.quantity}</span>
            <span>{formatCurrency(price)} each</span>
            <strong>{formatCurrency(price * item.quantity)}</strong>
          </div>
        )
      })}
      <div className="summary-row total">
        <span>Final total</span>
        <strong>{formatCurrency(orderTotal(order))}</strong>
      </div>
    </div>
  )
}
