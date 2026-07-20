import { Link } from 'react-router-dom'
import { formatCurrency } from '../../utils/formatters'

export default function ProductDetailsContent({ product, onAddToCart }) {
  return (
    <div>
      <p className="eyebrow">{product.category}</p>
      <h1>{product.name}</h1>
      <p className="details-price">{formatCurrency(product.price)}</p>
      <p className="description">{product.description}</p>
      <div className="details-actions">
        <button type="button" onClick={onAddToCart}>Add to Cart</button>
        <Link className="button secondary" to="/">Back to Products</Link>
      </div>
    </div>
  )
}
