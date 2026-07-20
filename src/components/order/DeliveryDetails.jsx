export default function DeliveryDetails({ customer }) {
  return (
    <aside className="order-panel">
      <h2>Delivery details</h2>
      <p>
        <strong>{customer.name}</strong><br />
        {customer.email}<br />
        {customer.phone}<br />
        {customer.address}
      </p>
    </aside>
  )
}
