export default function CartAlert({ product, onDismiss }) {
  if (!product) return null

  return (
    <div className="cart-alert" role="status" aria-live="polite">
      <span className="cart-alert-icon" aria-hidden="true">✓</span>
      <div>
        <strong>Added to cart</strong>
        <p>{product.name} is now in your cart.</p>
      </div>
      <button type="button" aria-label="Dismiss notification" onClick={onDismiss}>×</button>
    </div>
  )
}
