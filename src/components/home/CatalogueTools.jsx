export default function CatalogueTools({ categories, category, search, onCategoryChange, onSearchChange }) {
  return (
    <div className="catalogue-tools">
      <label className="search-field">
        <span className="sr-only">Search products</span>
        <input
          type="search"
          placeholder="Search products…"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </label>
      <div className="category-filters" aria-label="Filter products by category">
        {categories.map((item) => (
          <button
            type="button"
            className={category === item ? 'active' : 'secondary'}
            aria-pressed={category === item}
            onClick={() => onCategoryChange(item)}
            key={item}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  )
}
