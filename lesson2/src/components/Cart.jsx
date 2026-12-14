import { useSelector, useDispatch } from "react-redux"
import { remove, changeQty, clear } from "../cart/redux"

export default function Cart() {
    const items = useSelector((state) => state.cart.items)
    const dispatch = useDispatch()

    return (
        <div>
            <h2>Корзина</h2>

            {items.length === 0 && <p>Корзина пустая</p>}

            <ul>
                {items.map((p) => (
                    <li key={p.id}>
                        {p.title} - {p.price} - {p.qty}

                        <button onClick={() => dispatch(
                            changeQty({ id: p.id, delta: -1 })
                        )}>
                            -
                        </button>

                        <button onClick={() => dispatch(
                            changeQty({ id: p.id, delta: 1 })
                        )}>
                            +
                        </button>

                        <button onClick={() => dispatch(
                            remove({ id: p.id })
                        )}>
                            Удалить
                        </button>
                    </li>
                ))}
            </ul>

            <button onClick={() => dispatch(clear())}>
                Очистить корзину
            </button>
        </div>
    )
}