import { useFavoriteStore } from './store'

function ProductCard({ product }) {
  const { favoriteProducts, addFavorite, removeFavorite } =
    useFavoriteStore()

  const isFavorite = favoriteProducts.some((item) => item.id === product.id)

  function handleFavorite() {
    if (isFavorite) {
      removeFavorite(product.id)
    } else {
      addFavorite(product)
    }
  }

  return (
    <div className="card">
      <img src={product.thumbnail} alt={product.title} loading="lazy" />
      <h3>{product.title}</h3>
      <p className="category">{product.category}</p>
      <p className="price">${product.price}</p>
      <button
        className={isFavorite ? 'favorite active' : 'favorite'}
        onClick={handleFavorite}
        aria-pressed={isFavorite}
      >
        {isFavorite ? '♥ В избранном' : '♡ Избранное'}
      </button>
    </div>
  )
}

export default ProductCard
