import { useDispatch } from "react-redux"
import { products } from "../data"
import { add } from "../cart/redux"

export default function ProductList() {
    const dispatch = useDispatch()

    return (
        <ul>
            {products.map((p) => (
                <li key={p.id}>
                    {p.title} - {p.price}

                    <button onClick={() => dispatch(add(p))}>
                        В корзину
                    </button>
                </li>
            ))}
        </ul>
    )
}