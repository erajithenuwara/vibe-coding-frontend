import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import OrderForm from '../components/OrderForm'
import { getOrderById, updateOrder } from '../services/orderService'

function EditOrder() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadOrder = async () => {
      try {
        const response = await getOrderById(id)
        setOrder(response.data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    loadOrder()
  }, [id])

  const handleSubmit = async (data) => {
    try {
      setIsSubmitting(true)
      setError('')
      const response = await updateOrder(id, data)
      navigate('/', { state: { message: response.message || 'Order updated successfully.' } })
    } catch (err) {
      setError(err.message)
      setIsSubmitting(false)
    }
  }

  if (loading) return <div className="loading"><span className="spinner" /><p>Loading order…</p></div>

  return (
    <section className="form-page">
      <div className="page-heading"><div><p className="eyebrow">Order details</p><h1>Edit order</h1><p>Update the customer or order information.</p></div></div>
      {error && <div className="alert alert--error" role="alert"><span>!</span>{error}</div>}
      {order ? <OrderForm initialValues={order} onSubmit={handleSubmit} isSubmitting={isSubmitting} submitLabel="Save changes" /> : <div className="empty-state"><h2>Order unavailable</h2><p>We could not load this order.</p><Link className="button button--primary" to="/">Back to orders</Link></div>}
    </section>
  )
}

export default EditOrder
