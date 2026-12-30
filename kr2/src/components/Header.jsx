import { NavLink } from "react-router-dom";
import { useStore } from "../store/useStore";

export default function Header() {
  const favorites = useStore((state) => state.favorites);
  const cart = useStore((state) => state.cart);
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header>
      <nav className="navigation">
        <NavLink className="logo" to="/">Mini Market</NavLink>
        <div className="links">
          <NavLink to="/" end>Каталог</NavLink>
          <NavLink to="/favorites">Избранное ({favorites.length})</NavLink>
          <NavLink to="/cart">Корзина ({count})</NavLink>
          <NavLink to="/products/create">Добавить товар</NavLink>
        </div>
      </nav>
    </header>
  );
}
