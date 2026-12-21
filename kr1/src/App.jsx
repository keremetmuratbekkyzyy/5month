import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useSearchParams } from 'react-router-dom'
import ProductCard from './ProductCard'
import { useFavoriteStore } from './store'

async function getProducts() {
  const response = await fetch('https://dummyjson.com/products?limit=0', { cache: 'no-store' })

  if (!response.ok) {
    throw new Error('Не удалось загрузить товары')
  }

  const data = await response.json()
  return data.products
}

function App() {
  const [searchParams, setSearchParams] = useSearchParams()
  const category = searchParams.get('category') || 'all'
  const sort = searchParams.get('sort') || ''
  const queryClient = useQueryClient()

  const favoriteProducts = useFavoriteStore((state) => state.favoriteProducts)

  const { data: products = [], isLoading, isError, isFetching } = useQuery({
    queryKey: ['products'],
    queryFn: getProducts,
    staleTime: 60000,
  })

  const categories = [...new Set(products.map((product) => product.category))]

  let filteredProducts = [...products]

  if (category !== 'all') {
    filteredProducts = filteredProducts.filter(
      (product) => product.category === category
    )
  }

  if (sort === 'asc') {
    filteredProducts.sort((a, b) => a.price - b.price)
  } else if (sort === 'desc') {
    filteredProducts.sort((a, b) => b.price - a.price)
  }

  function changeParams(name, value) {
    const params = new URLSearchParams(searchParams)

    if (value === 'all' || value === '') {
      params.delete(name)
    } else {
      params.set(name, value)
    }

    setSearchParams(params)
  }

  function updateProducts() {
    queryClient.invalidateQueries({ queryKey: ['products'] })
  }

  return (
    <div className="container">
      <header>
        <h1>Каталог товаров</h1>
        <span className="favorite-count">♥ Избранное: {favoriteProducts.length}</span>
      </header>

      <div className="filters">
        <label>
          Категория
          <select
            value={category}
            onChange={(e) => changeParams('category', e.target.value)}
          >
            <option value="all">Все товары</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label>
          Сортировка
          <select
            value={sort}
            onChange={(e) => changeParams('sort', e.target.value)}
          >
            <option value="">По умолчанию</option>
            <option value="asc">От дешёвых к дорогим</option>
            <option value="desc">От дорогих к дешёвым</option>
          </select>
        </label>

        <button className="update" onClick={updateProducts} disabled={isFetching}>
          {isFetching ? 'Загрузка...' : 'Обновить товары'}
        </button>
      </div>

      {isLoading ? (
        <p className="message">Загрузка товаров...</p>
      ) : isError ? (
        <p className="message error">Ошибка при загрузке товаров. Попробуйте обновить.</p>
      ) : (
        <>
          <p className="result-count">Найдено товаров: {filteredProducts.length}</p>
          {filteredProducts.length === 0 ? (
            <p className="message">Товары не найдены</p>
          ) : (
            <div className="products">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default App
