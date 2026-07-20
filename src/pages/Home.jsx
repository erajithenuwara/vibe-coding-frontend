import { useCallback, useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import OrderList from '../components/OrderList'
import ConfirmDelete from '../components/ConfirmDelete'
import { deleteOrder, getOrders } from '../services/orderService'
import '../styles/Order.css'

function Home() {
  const location = useLocation()
  const navigate = useNavigate()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState(() => location.state?.message || '')
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const loadOrders = useCallback(async () => {
    try {
      setLoading(true)
      setError('')
      const response = await getOrders()
      setOrders(Array.isArray(response.data) ? response.data : [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true
    getOrders()
      .then((response) => {
        if (active) setOrders(Array.isArray(response.data) ? response.data : [])
      })
      .catch((err) => {
        if (active) setError(err.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => { active = false }
  }, [])
  useEffect(() => {
    if (location.state?.message) {
      navigate(location.pathname, { replace: true, state: {} })
    }
  }, [location.pathname, location.state, navigate])

  const handleDelete = async () => {
    try {
      setIsDeleting(true)
      setError('')
      const response = await deleteOrder(selectedOrder._id)
      setMessage(response.message || 'Order deleted successfully.')
      setSelectedOrder(null)
      await loadOrders()
    } catch (err) {
      setError(err.message)
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <>
      <section className="page-heading">
        <div><p className="eyebrow">Dashboard</p><h1>Orders</h1><p>View and manage all customer orders in one place.</p></div>
        <Link className="button button--primary heading-add" to="/orders/add">+ Add order</Link>
      </section>
      {message && <div className="alert alert--success" role="status"><span>✓</span>{message}<button type="button" onClick={() => setMessage('')} aria-label="Dismiss">×</button></div>}
      {error && <div className="alert alert--error" role="alert"><span>!</span>{error}<button type="button" onClick={() => setError('')} aria-label="Dismiss">×</button></div>}
      {loading ? <div className="loading"><span className="spinner" /><p>Loading orders…</p></div> : <OrderList orders={orders} onDelete={setSelectedOrder} />}
      <ConfirmDelete order={selectedOrder} isDeleting={isDeleting} onConfirm={handleDelete} onCancel={() => setSelectedOrder(null)} />
    </>
  )
}

export default Home
