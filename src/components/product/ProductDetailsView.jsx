import ProductDetailsContent from './ProductDetailsContent'
import ProductDetailsImage from './ProductDetailsImage'

export default function ProductDetailsView({ product, onAddToCart }) {
  return (
    <article className="product-details">
      <ProductDetailsImage product={product} />
      <ProductDetailsContent product={product} onAddToCart={onAddToCart} />
    </article>
  )
}
