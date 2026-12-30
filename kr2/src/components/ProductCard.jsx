import { Link } from "react-router-dom";
import { useStore } from "../store/useStore";
import ProductImage from "./ProductImage";

export default function ProductCard({ product }) {
  const favorites = useStore((state) => state.favorites);
  const toggleFavorite = useStore((state) => state.toggleFavorite);
  const addToCart = useStore((state) => state.addToCart);
  const myProducts = useStore((state) => state.myProducts);
  const isFavorite = favorites.some((item) => item.id === product.id);

  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`}>
        <ProductImage product={product} />
      </Link>
      <div className="product-content">
        <div className="category">{product.category?.name || "Товар"}</div>
        <Link className="product-title" to={`/products/${product.id}`}>
          {product.title}
        </Link>
        {myProducts.includes(product.id) && <small className="own-label">Мой товар</small>}
        <strong className="price">{product.price} $</strong>
        <div className="card-actions">
          <button onClick={() => addToCart(product)}>В корзину</button>
          <button
            className={isFavorite ? "favorite selected" : "favorite"}
            aria-label={isFavorite ? "Убрать из избранного" : "В избранное"}
            aria-pressed={isFavorite}
            onClick={() => toggleFavorite(product)}
          >
            {isFavorite ? "♥" : "♡"}
          </button>
        </div>
      </div>
    </article>
  );
}
