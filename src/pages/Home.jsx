import { useEffect, useMemo, useRef, useState } from 'react'
import CartAlert from '../components/home/CartAlert'
import HeroSection from '../components/home/HeroSection'
import ProductCatalogue from '../components/home/ProductCatalogue'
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

    const loadProducts = async () => {
      try {
        const data = await getProducts()
        if (active) setProducts(Array.isArray(data) ? data : data?.products || [])
      } catch (requestError) {
        if (active) setError(requestError.message)
      } finally {
        if (active) setLoading(false)
      }
    }

    loadProducts()
    return () => { active = false }
  }, [])

  useEffect(() => () => clearTimeout(alertTimer.current), [])

  const showAddedAlert = (product) => {
    clearTimeout(alertTimer.current)
    setAddedProduct(product)
    alertTimer.current = setTimeout(() => setAddedProduct(null), 3000)
  }

  const categories = useMemo(
    () => ['All', ...new Set(products.map((product) => product.category))],
    [products],
  )

  const visibleProducts = useMemo(() => {
    const query = search.trim().toLowerCase()
    return products.filter((product) => {
      const matchesCategory = category === 'All' || product.category === category
      const searchableText = `${product.name} ${product.description} ${product.category}`.toLowerCase()
      return matchesCategory && (!query || searchableText.includes(query))
    })
  }, [products, search, category])

  return (
    <>
      <HeroSection />
      <ProductCatalogue
        products={products}
        visibleProducts={visibleProducts}
        loading={loading}
        error={error}
        categories={categories}
        category={category}
        search={search}
        onCategoryChange={setCategory}
        onSearchChange={setSearch}
        onProductAdded={showAddedAlert}
      />
      <CartAlert product={addedProduct} onDismiss={() => setAddedProduct(null)} />
    </>
  )
}
