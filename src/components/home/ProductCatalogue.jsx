import EmptyState from '../EmptyState'
import LoadingSpinner from '../LoadingSpinner'
import Message from '../Message'
import ProductList from '../ProductList'
import CatalogueTools from './CatalogueTools'

export default function ProductCatalogue({
  products,
  visibleProducts,
  loading,
  error,
  categories,
  category,
  search,
  onCategoryChange,
  onSearchChange,
  onProductAdded,
}) {
  const renderContent = () => {
    if (loading) return <LoadingSpinner label="Gathering local favourites…" />
    if (error) return <Message type="error">{error}</Message>
    if (visibleProducts.length) {
      return <ProductList products={visibleProducts} onProductAdded={onProductAdded} />
    }
    if (products.length) {
      return <EmptyState title="No matching products" message="Try another search or category." />
    }
    return <EmptyState title="No products yet" message="Please check back soon for new local finds." />
  }

  return (
    <section id="products" className="catalogue">
      <div className="section-heading">
        <div>
          <p className="eyebrow">The local collection</p>
          <h2>Made here. Loved everywhere.</h2>
        </div>
        <p>Every purchase supports Sri Lankan makers.</p>
      </div>
      {!loading && !error && products.length > 0 && (
        <CatalogueTools
          categories={categories}
          category={category}
          search={search}
          onCategoryChange={onCategoryChange}
          onSearchChange={onSearchChange}
        />
      )}
      {renderContent()}
    </section>
  )
}
