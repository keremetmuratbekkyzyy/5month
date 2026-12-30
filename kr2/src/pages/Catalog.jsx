import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { getCategories, getProducts, getErrorMessage, SURNAME } from "../api/products";
import ProductCard from "../components/ProductCard";

const LIMIT = 12;

export default function Catalog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawPage = Number(searchParams.get("page"));
  const page = Number.isSafeInteger(rawPage) && rawPage > 0 ? rawPage : 1;
  const title = searchParams.get("title") || "";
  const categoryId = searchParams.get("categoryId") || "";
  const min = searchParams.get("price_min") || "";
  const max = searchParams.get("price_max") || "";
  const sort = searchParams.get("sort") || "";

  const params = { offset: (page - 1) * LIMIT, limit: LIMIT };
  if (title.trim()) params.title = title.trim();
  if (categoryId) params.categoryId = categoryId;
  if (min !== "") params.price_min = min;
  if (max !== "") params.price_max = max;

  const badPrice = min !== "" && max !== "" && Number(min) > Number(max);

  const productsQuery = useQuery({
    queryKey: ["products", params],
    queryFn: () => getProducts(params),
    enabled: !badPrice,
  });

  const categoriesQuery = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

  function changeFilter(name, value) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(name, value);
    else next.delete(name);
    if (name !== "sort") next.delete("page");
    setSearchParams(next, { replace: true });
  }

  function changePage(nextPage) {
    const next = new URLSearchParams(searchParams);
    next.set("page", String(nextPage));
    setSearchParams(next);
  }

  const products = productsQuery.data || [];
  const sortedProducts = [...products];

  if (sort === "asc") sortedProducts.sort((a, b) => a.price - b.price);
  if (sort === "desc") sortedProducts.sort((a, b) => b.price - a.price);
  if (sort === "name") sortedProducts.sort((a, b) => a.title.localeCompare(b.title));

  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Каталог товаров</h1>
          <p>Найдите товары по названию, категории и цене.</p>
        </div>
        <button className="secondary" onClick={() => changeFilter("title", SURNAME)}>
          Найти мои товары
        </button>
      </div>
      <section className="filters">
        <label>Название
          <input value={title} onChange={(e) => changeFilter("title", e.target.value)} placeholder="Поиск товара" />
        </label>
        <label>Категория
          <select value={categoryId} onChange={(e) => changeFilter("categoryId", e.target.value)} disabled={categoriesQuery.isPending || categoriesQuery.isError}>
            <option value="">Все категории</option>
            {categoriesQuery.data?.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
          </select>
        </label>
        <label>Цена от
          <input type="number" min="0" placeholder="0" value={min} onChange={(e) => changeFilter("price_min", e.target.value)} />
        </label>
        <label>Цена до
          <input type="number" min="0" placeholder="1000" value={max} onChange={(e) => changeFilter("price_max", e.target.value)} />
        </label>
        <label>Сортировка на странице
          <select value={sort} onChange={(e) => changeFilter("sort", e.target.value)}>
            <option value="">По умолчанию</option>
            <option value="asc">Сначала дешёвые</option>
            <option value="desc">Сначала дорогие</option>
            <option value="name">По названию</option>
          </select>
        </label>
        <button className="secondary" onClick={() => setSearchParams({})}>Сбросить</button>
      </section>

      {categoriesQuery.isError && <p className="error">Не удалось загрузить категории. <button className="secondary" onClick={() => categoriesQuery.refetch()}>Повторить</button></p>}
      {badPrice ? <p className="error">Минимальная цена не может быть больше максимальной.</p>
        : productsQuery.isPending ? <p className="message">Загрузка товаров...</p>
        : productsQuery.isError ? <p className="error">{getErrorMessage(productsQuery.error)} <button className="secondary" onClick={() => productsQuery.refetch()}>Повторить</button></p>
        : <>
          {products.length === 0 ? <p className="message">Товары не найдены.</p> : (
            <div className="product-grid">
              {sortedProducts.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          )}
          <div className="pagination">
            <button disabled={page === 1 || productsQuery.isFetching} onClick={() => changePage(page - 1)}>Назад</button>
            <span>Страница {page}</span>
            <button disabled={products.length < LIMIT || productsQuery.isFetching} onClick={() => changePage(page + 1)}>Вперёд</button>
          </div>
        </>
      }
    </>
  );
}
