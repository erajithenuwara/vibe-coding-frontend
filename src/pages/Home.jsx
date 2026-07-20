import { useEffect, useState } from 'react'
import ProductList from '../components/ProductList'
import LoadingSpinner from '../components/LoadingSpinner'
import Message from '../components/Message'
import EmptyState from '../components/EmptyState'
import { getProducts } from '../services/productService'
import '../styles/Product.css'

export default function Home() {
  const [products, setProducts] = useState([]), [loading, setLoading] = useState(true), [error, setError] = useState('')
  useEffect(() => { let active = true; (async () => { try { const data = await getProducts(); if (active) setProducts(Array.isArray(data) ? data : data?.products || []) } catch (e) { if (active) setError(e.message) } finally { if (active) setLoading(false) } })(); return () => { active = false } }, [])
  return <><section className="hero"><div><p className="eyebrow">Thoughtfully made in Sri Lanka</p><h1>Bring a little piece of Ceylon home.</h1><p>Discover authentic tea, spices, crafts and apparel from local makers across the island.</p><a className="button" href="#products">Explore products</a></div><div className="hero-mark" aria-hidden="true">සිලෝන්</div></section><section id="products" className="catalogue"><div className="section-heading"><div><p className="eyebrow">The local collection</p><h2>Made here. Loved everywhere.</h2></div><p>Every purchase supports Sri Lankan makers.</p></div>{loading ? <LoadingSpinner label="Gathering local favourites…" /> : error ? <Message type="error">{error}</Message> : products.length ? <ProductList products={products} /> : <EmptyState title="No products yet" message="Please check back soon for new local finds." />}</section></>
}
