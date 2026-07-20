import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CheckoutForm from '../components/CheckoutForm'
import EmptyState from '../components/EmptyState'
import Message from '../components/Message'
import CheckoutHeader from '../components/checkout/CheckoutHeader'
import OrderSummary from '../components/checkout/OrderSummary'
import useCart from '../context/useCart'
import { createOrder } from '../services/orderService'
import { getId } from '../utils/formatters'
import '../styles/Form.css'

const initialValues = { name: '', email: '', phone: '', address: '' }

function validateCheckout(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Customer name is required.'
  if (!values.email.trim()) errors.email = 'Email is required.'
  else if (!/^\S+@\S+\.\S+$/.test(values.email)) errors.email = 'Enter a valid email.'

  const phoneDigits = values.phone.replace(/\D/g, '')
  if (!phoneDigits) errors.phone = 'Phone is required.'
  else if (phoneDigits.length < 9 || phoneDigits.length > 15) errors.phone = 'Enter 9 to 15 digits.'
  if (!values.address.trim()) errors.address = 'Address is required.'
  return errors
}

export default function Checkout() {
  const { cartItems, cartTotal } = useCart()
  const navigate = useNavigate()
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (!cartItems.length) {
    return <EmptyState title="Your cart is empty" message="Add a product before checking out." actionLabel="Browse Products" />
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((currentValues) => ({ ...currentValues, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const validationErrors = validateCheckout(values)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length) return

    setSubmitting(true)
    setError('')
    try {
      const items = cartItems.map((item) => ({ productId: getId(item), quantity: item.quantity }))
      const order = await createOrder({ customer: values, items })
      const orderId = getId(order) ?? order?.orderId
      if (!orderId) throw new Error('The server did not return an order ID.')
      navigate(`/payment/${orderId}`)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section>
      <CheckoutHeader />
      {error && <Message type="error">{error}</Message>}
      <div className="checkout-layout">
        <CheckoutForm
          values={values}
          errors={errors}
          onChange={handleChange}
          onSubmit={handleSubmit}
          submitting={submitting}
        />
        <OrderSummary items={cartItems} total={cartTotal} />
      </div>
    </section>
  )
}
