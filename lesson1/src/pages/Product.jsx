import { useLoaderData, useNavigate } from 'react-router-dom'

export default function Product() {
    const product = useLoaderData()
    const navigate = useNavigate()

    return (
        <div>
            <h2>{product.title}</h2>
            <img src={product.thumbnail} alt={product.title} width="200" />
            <p>{product.description}</p>
            <p>Цена: {product.price} $</p>
            <p>Категория: {product.category}</p>
            <button onClick={() => navigate(-1)}>Назад</button>
        </div>
    )
}
