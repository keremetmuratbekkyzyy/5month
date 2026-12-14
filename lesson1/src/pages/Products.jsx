import { Link, useLoaderData, useSearchParams } from 'react-router-dom'

export default function Products() {
    const { products, categories } = useLoaderData()
    const [searchParams, setSearchParams] = useSearchParams()
    const q = searchParams.get('q') || ''
    const category = searchParams.get('category') || ''

    function search(e) {
        e.preventDefault()
        const params = {}
        const text = e.currentTarget.elements.q.value
        const selected = e.currentTarget.elements.category.value

        if (text) params.q = text
        if (selected) params.category = selected
        setSearchParams(params)
    }

    return (
        <div>
            <h2>Каталог товаров</h2>

            <form onSubmit={search} key={q + '|' + category}>
                <input name="q" placeholder="Поиск" defaultValue={q} />
                <select name="category" defaultValue={category}>
                    <option value="">Все категории</option>
                    {categories.map((c) => (
                        <option key={c} value={c}>{c}</option>
                    ))}
                </select>
                <button>Найти</button>
            </form>

            {products.length === 0 && <p>Товары не найдены</p>}

            <ul>
                {products.map((p) => (
                    <li key={p.id}>
                        {p.title} - {p.price} $
                        <Link to={`/products/${p.id}`}>Подробнее</Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}
