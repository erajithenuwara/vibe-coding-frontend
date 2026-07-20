import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import LoadingSpinner from '../components/LoadingSpinner'
import Message from '../components/Message'
import ConfirmationHeader from '../components/order/ConfirmationHeader'
import DeliveryDetails from '../components/order/DeliveryDetails'
import OrderDetails from '../components/order/OrderDetails'
import PaymentIncomplete from '../components/order/PaymentIncomplete'
import { getOrderById } from '../services/orderService'
import { orderCustomer } from '../utils/formatters'
import '../styles/Order.css'

export default function OrderConfirmation() {
  const { orderId } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    const loadOrder = async () => {
      try {
        const data = await getOrderById(orderId)
        if (active) setOrder(data?.order ?? data)
      } catch (requestError) {
        if (active) setError(requestError.message)
      } finally {
        if (active) setLoading(false)
      }
    }

    loadOrder()
    return () => { active = false }
  }, [orderId])

  if (loading) return <LoadingSpinner label="Confirming your order…" />
  if (error) return <Message type="error">{error}</Message>
  if (order?.paymentStatus !== 'SUCCESS') return <PaymentIncomplete orderId={orderId} />

  const customer = orderCustomer(order)
  return (
    <section className="confirmation">
      <ConfirmationHeader customerName={customer.name} />
      <div className="confirmation-grid">
        <OrderDetails order={order} orderId={orderId} />
        <DeliveryDetails customer={customer} />
      </div>
      <Link className="button" to="/">Continue Shopping</Link>
    </section>
  )
}
