import { Link } from 'react-router-dom'
import useCart from '../context/useCart'
import { formatCurrency, getId, imageUrl } from '../utils/formatters'
export default function ProductCard({ product }) { const { addToCart } = useCart(); return <article className="product-card"><div className="product-image-wrap">{imageUrl(product) ? <img src={imageUrl(product)} alt={product.name} /> : <span>Image unavailable</span>}</div><div className="product-card-body"><p className="eyebrow">{product.category}</p><h3>{product.name}</h3><p className="price">{formatCurrency(product.price)}</p><div className="card-actions"><Link className="button secondary" to={`/products/${getId(product)}`}>View Details</Link><button onClick={() => addToCart(product)}>Add to Cart</button></div></div></article> }
