import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import useCart from '../context/useCart'
import { getProductById } from '../services/productService'
import { formatCurrency, imageUrl } from '../utils/formatters'
import LoadingSpinner from '../components/LoadingSpinner'
import Message from '../components/Message'
import EmptyState from '../components/EmptyState'
import '../styles/Product.css'
export default function ProductDetails() { const { id } = useParams(), { addToCart } = useCart(); const [product,setProduct]=useState(null),[loading,setLoading]=useState(true),[error,setError]=useState('')
  useEffect(()=>{let active=true;(async()=>{try{const data=await getProductById(id);if(active)setProduct(data?.product??data)}catch(e){if(active)setError(e.message)}finally{if(active)setLoading(false)}})();return()=>{active=false}},[id])
  if(loading)return <LoadingSpinner label="Loading product…"/>; if(error)return <Message type="error">{error}</Message>; if(!product)return <EmptyState title="Product not found" message="That product may no longer be available." actionLabel="Back to Products"/>
  return <article className="product-details"><div className="details-image">{imageUrl(product)?<img src={imageUrl(product)} alt={product.name}/>:<span>Image unavailable</span>}</div><div><p className="eyebrow">{product.category}</p><h1>{product.name}</h1><p className="details-price">{formatCurrency(product.price)}</p><p className="description">{product.description}</p><div className="details-actions"><button onClick={()=>addToCart(product)}>Add to Cart</button><Link className="button secondary" to="/">Back to Products</Link></div></div></article>
}
