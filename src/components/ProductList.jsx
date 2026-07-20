import ProductCard from './ProductCard'
export default function ProductList({ products, onProductAdded }) { return <div className="product-grid">{products.map((product) => <ProductCard key={product._id ?? product.id} product={product} onProductAdded={onProductAdded} />)}</div> }
