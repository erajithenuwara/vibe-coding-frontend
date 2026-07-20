import { useEffect, useState } from 'react'
import { getOrders } from '../services/orderService'
import { formatCurrency, formatDate } from '../utils/formatters'
import LoadingSpinner from '../components/LoadingSpinner'
import Message from '../components/Message'
import EmptyState from '../components/EmptyState'
import '../styles/Admin.css'


export default function AdminOrders() {





  
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    let active = true
    ;(async () => {
      try { const data = await getOrders(); if (active) setOrders(Array.isArray(data) ? data : data?.orders || []) }
      catch (requestError) { if (active) setError(requestError.message) }
      finally { if (active) setLoading(false) }
    })()
    return () => { active = false }
  }, [])
  if (loading) return <LoadingSpinner label="Loading orders…" />

  return <section className="admin-page"><div className="page-title"><p className="eyebrow">Store administration</p><h1>Orders</h1><p>Latest 100 customer orders</p></div>{error ? <Message type="error">{error}</Message> : !orders.length ? <EmptyState title="No orders yet" message="Customer orders will appear here." /> : <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Order</th><th>Customer</th><th>Created</th><th>Items</th><th>Payment</th><th>Status</th><th>Total</th></tr></thead><tbody>{orders.map((order) => <tr key={order._id}><td data-label="Order"><strong>{order.orderId}</strong></td><td data-label="Customer">{order.customer?.name}<small>{order.customer?.email}</small></td><td data-label="Created">{formatDate(order.createdAt)}</td><td data-label="Items">{order.items?.reduce((sum, item) => sum + item.quantity, 0)}</td><td data-label="Payment"><span className={`status status-${order.paymentStatus?.toLowerCase()}`}>{order.paymentStatus}</span></td><td data-label="Status">{order.orderStatus?.replace('_', ' ')}</td><td data-label="Total"><strong>{formatCurrency(order.totalAmount)}</strong></td></tr>)}</tbody></table></div>}</section>
}
