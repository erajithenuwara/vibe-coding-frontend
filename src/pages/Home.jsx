import { useEffect, useMemo, useRef, useState } from 'react'
import ProductList from '../components/ProductList'
import LoadingSpinner from '../components/LoadingSpinner'
import Message from '../components/Message'
import EmptyState from '../components/EmptyState'
import { getProducts } from '../services/productService'
import '../styles/Product.css'

export default function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [addedProduct, setAddedProduct] = useState(null)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const alertTimer = useRef(null)

  useEffect(() => {
    let active = true
    ;(async () => {
      try {
        const data = await getProducts()
        if (active) setProducts(Array.isArray(data) ? data : data?.products || [])
      } catch (requestError) {
        if (active) setError(requestError.message)
      } finally {
        if (active) setLoading(false)
      }
    })()
    return () => { active = false }
  }, [])

  useEffect(() => () => clearTimeout(alertTimer.current), [])

  const showAddedAlert = (product) => {
    clearTimeout(alertTimer.current)
    setAddedProduct(product)
    alertTimer.current = setTimeout(() => setAddedProduct(null), 3000)
  }

  const categories = useMemo(() => ['All', ...new Set(products.map((product) => product.category))], [products])
  const visibleProducts = useMemo(() => {
    const query = search.trim().toLowerCase()
    return products.filter((product) => {
      const matchesCategory = category === 'All' || product.category === category
      const matchesSearch = !query || `${product.name} ${product.description} ${product.category}`.toLowerCase().includes(query)
      return matchesCategory && matchesSearch
    })
  }, [products, search, category])

  return <>
    <section className="hero">
      <div className="hero-content">
        <span className="hero-tradition">ශ්‍රී ලංකාවෙන් · From Sri Lanka</span>
        <p className="eyebrow">Thoughtfully made in Sri Lanka</p>
        <h1>Bring a little piece of Ceylon home.</h1>
        <p>Discover authentic tea, spices, crafts and apparel from local makers across the island.</p>
        <a className="button" href="#products">Explore products</a>
      </div>
      <div className="hero-mark" aria-hidden="true">සිලෝන්</div>
    </section>
    <section id="products" className="catalogue">
      <div className="section-heading">
        <div><p className="eyebrow">The local collection</p><h2>Made here. Loved everywhere.</h2></div>
        <p>Every purchase supports Sri Lankan makers.</p>
      </div>
      {!loading && !error && products.length > 0 && <div className="catalogue-tools">
        <label className="search-field"><span className="sr-only">Search products</span><input type="search" placeholder="Search products…" value={search} onChange={(event) => setSearch(event.target.value)} /></label>
        <div className="category-filters" aria-label="Filter products by category">
          {categories.map((item) => <button type="button" className={category === item ? 'active' : 'secondary'} aria-pressed={category === item} onClick={() => setCategory(item)} key={item}>{item}</button>)}
        </div>
      </div>}
      {loading
        ? <LoadingSpinner label="Gathering local favourites…" />
        : error
          ? <Message type="error">{error}</Message>
          : visibleProducts.length
            ? <ProductList products={visibleProducts} onProductAdded={showAddedAlert} />
            : products.length
              ? <EmptyState title="No matching products" message="Try another search or category." />
            : <EmptyState title="No products yet" message="Please check back soon for new local finds." />}
    </section>
    {addedProduct && <div className="cart-alert" role="status" aria-live="polite">
      <span className="cart-alert-icon" aria-hidden="true">✓</span>
      <div><strong>Added to cart</strong><p>{addedProduct.name} is now in your cart.</p></div>
      <button type="button" aria-label="Dismiss notification" onClick={() => setAddedProduct(null)}>×</button>
    </div>}
  </>
}
