import OrderCard from './OrderCard'

function OrderList({ orders, onDelete }) {
  if (!orders.length) {
    return (
      <div className="empty-state">
        <span aria-hidden="true">📦</span>
        <h2>No orders yet</h2>
        <p>Create your first order to see it here.</p>
      </div>
    )
  }

  return <div className="order-grid">{orders.map((order) => <OrderCard key={order._id} order={order} onDelete={onDelete} />)}</div>
}

export default OrderList
