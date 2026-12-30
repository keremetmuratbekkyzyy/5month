import { Link } from "react-router-dom";
import { useStore } from "../store/useStore";
import ProductCard from "../components/ProductCard";

export default function Favorites() {
  const favorites = useStore((state) => state.favorites);
  return (
    <>
      <h1>Избранное</h1>
      {favorites.length === 0 ? (
        <div className="message">Пока нет избранных товаров. <Link to="/">В каталог</Link></div>
      ) : (
        <div className="product-grid">
          {favorites.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      )}
    </>
  );
}
