export default function ConfirmationHeader({ customerName }) {
  return (
    <>
      <div className="success-icon">✓</div>
      <p className="eyebrow">Payment successful</p>
      <h1>Thank you, {customerName}!</h1>
      <p>Your order has been confirmed. Keep the reference below for your records.</p>
    </>
  )
}
