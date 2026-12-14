import { Link, useRouteError } from 'react-router-dom'

export default function ErrorPage() {
    const error = useRouteError()

    return (
        <div>
            <h2>Ошибка</h2>
            <p>{error.message || 'Не удалось загрузить данные'}</p>
            <Link to="/products">В каталог</Link>
        </div>
    )
}
