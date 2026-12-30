import { Link } from "react-router-dom";
import { useStore } from "../store/useStore";
import ProductImage from "../components/ProductImage";

export default function Cart() {
  const cart = useStore((state) => state.cart);
  const changeQuantity = useStore((state) => state.changeQuantity);
  const removeFromCart = useStore((state) => state.removeFromCart);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      <h1>Корзина</h1>
      {cart.length === 0 ? (
        <div className="message">Корзина пуста. <Link to="/">В каталог</Link></div>
      ) : (
        <>
          <div className="cart-list">
            {cart.map((item) => (
              <article className="cart-item" key={item.id}>
                <ProductImage product={item} />
                <div className="cart-name">
                  <Link to={`/products/${item.id}`}>{item.title}</Link>
                  <span>{item.price} $</span>
                </div>
                <div className="quantity">
                  <button className="secondary" onClick={() => changeQuantity(item.id, -1)}>−</button>
                  <span>{item.quantity}</span>
                  <button className="secondary" onClick={() => changeQuantity(item.id, 1)}>+</button>
                </div>
                <strong>{(item.price * item.quantity).toFixed(2)} $</strong>
                <button className="danger" onClick={() => removeFromCart(item.id)}>Убрать</button>
              </article>
            ))}
          </div>
          <h2 className="total">Итого: {total.toFixed(2)} $</h2>
        </>
      )}
    </>
  );
}
