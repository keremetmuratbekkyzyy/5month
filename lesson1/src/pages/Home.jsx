import { Link } from 'react-router-dom'

export default function Home() {
    return (
        <div>
            <h2>Главная</h2>
            <p>Добро пожаловать в наш магазин!</p>
            <Link to="/products">Перейти в каталог</Link>
        </div>
    )
}
