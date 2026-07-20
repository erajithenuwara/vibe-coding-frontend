import { imageUrl } from '../../utils/formatters'

export default function ProductDetailsImage({ product }) {
  const source = imageUrl(product)

  return (
    <div className="details-image">
      {source
        ? <img src={source} alt={product.name} />
        : <span>Image unavailable</span>}
    </div>
  )
}
