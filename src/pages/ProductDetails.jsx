import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import LoadingSpinner from '../components/LoadingSpinner'
import Message from '../components/Message'
import ProductDetailsView from '../components/product/ProductDetailsView'
import useCart from '../context/useCart'
import { getProductById } from '../services/productService'
import '../styles/Product.css'

export default function ProductDetails() {
  const { id } = useParams()
  const { addToCart } = useCart()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    const loadProduct = async () => {
      try {
        const data = await getProductById(id)
        if (active) setProduct(data?.product ?? data)
      } catch (requestError) {
        if (active) setError(requestError.message)
      } finally {
        if (active) setLoading(false)
      }
    }

    loadProduct()
    return () => { active = false }
  }, [id])

  if (loading) return <LoadingSpinner label="Loading product…" />
  if (error) return <Message type="error">{error}</Message>
  if (!product) {
    return (
      <EmptyState
        title="Product not found"
        message="That product may no longer be available."
        actionLabel="Back to Products"
      />
    )
  }

  return <ProductDetailsView product={product} onAddToCart={() => addToCart(product)} />
}
