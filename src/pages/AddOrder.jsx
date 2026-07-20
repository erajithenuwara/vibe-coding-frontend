import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import OrderForm from '../components/OrderForm'
import { createOrder } from '../services/orderService'

function AddOrder() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (data) => {
    try {
      setIsSubmitting(true)
      setError('')
      const response = await createOrder(data)
      navigate('/', { state: { message: response.message || 'Order created successfully.' } })
    } catch (err) {
      setError(err.message)
      setIsSubmitting(false)
    }
  }

  return (
    <section className="form-page">
      <div className="page-heading"><div><p className="eyebrow">New order</p><h1>Add an order</h1><p>Enter the customer and order information below.</p></div></div>
      {error && <div className="alert alert--error" role="alert"><span>!</span>{error}</div>}
      <OrderForm onSubmit={handleSubmit} isSubmitting={isSubmitting} submitLabel="Create order" />
    </section>
  )
}

export default AddOrder
