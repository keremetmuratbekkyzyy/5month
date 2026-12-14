# Lesson 1 — Каталог товаров

Учебный проект на React Router DOM. Данные из DummyJSON, без Redux.

## Запуск

```bash
npm install
npm run dev
```

## Как работает

- `router.jsx` — маршруты страниц, loader и errorElement.
- `RootLayout.jsx` — общее меню NavLink и Outlet.
- `loaders.js` — запросы fetch к API.
- `Products.jsx` — useLoaderData, useSearchParams, список товаров через map.
- `Product.jsx` — данные товара из loader, кнопка назад через useNavigate(-1).

В каталоге введи название или выбери категорию и нажми «Найти». Параметры q и category появляются в URL. Чтобы сбросить фильтры, очисти поле, выбери «Все категории» и снова нажми «Найти».
