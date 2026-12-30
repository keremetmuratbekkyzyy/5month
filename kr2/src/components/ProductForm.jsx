import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getCategories, getErrorMessage, SURNAME } from "../api/products";
import { getImage } from "./ProductImage";

export default function ProductForm({ product, onSubmit, isPending, error, buttonText }) {
  const [title, setTitle] = useState(product?.title || SURNAME + " ");
  const [price, setPrice] = useState(product?.price ?? "");
  const [description, setDescription] = useState(product?.description || "");
  const [categoryId, setCategoryId] = useState(product?.category?.id || "");
  const [image, setImage] = useState(getImage(product?.images));
  const [formError, setFormError] = useState("");

  const categoriesQuery = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

  function handleSubmit(e) {
    e.preventDefault();
    let name = title.trim();
    if (!name || name === SURNAME || !description.trim() || !categoryId || !image.trim()) {
      setFormError("Заполните все поля, включая название товара после фамилии.");
      return;
    }
    if (!Number.isFinite(Number(price)) || Number(price) <= 0) {
      setFormError("Цена должна быть больше нуля.");
      return;
    }
    if (!/^https?:\/\//i.test(image.trim())) {
      setFormError("Введите ссылку на изображение (http:// или https://).");
      return;
    }
    if (!name.startsWith(SURNAME + " ")) name = SURNAME + " " + name;
    setFormError("");
    onSubmit({
      title: name,
      price: Number(price),
      description: description.trim(),
      categoryId: Number(categoryId),
      images: [image.trim()],
    });
  }

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <label>Название
        <input value={title} onChange={(e) => setTitle(e.target.value)} required />
      </label>
      <label>Цена ($)
        <input type="number" min="0.01" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} required />
      </label>
      <label>Описание
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows="4" required />
      </label>
      <label>Категория
        <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} required disabled={categoriesQuery.isPending || categoriesQuery.isError}>
          <option value="">Выберите категорию</option>
          {categoriesQuery.data?.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
        </select>
      </label>
      {categoriesQuery.isError && <p className="error">Не удалось загрузить категории. <button type="button" className="secondary" onClick={() => categoriesQuery.refetch()}>Повторить</button></p>}
      <label>URL изображения
        <input type="url" value={image} onChange={(e) => setImage(e.target.value)} placeholder="https://..." required />
      </label>
      <p className="hint">Фамилия {SURNAME} добавляется в начало названия автоматически.</p>
      {formError && <p className="error">{formError}</p>}
      {error && <p className="error">{getErrorMessage(error)}</p>}
      <button disabled={isPending || categoriesQuery.isPending || categoriesQuery.isError}>
        {isPending ? "Сохранение..." : buttonText}
      </button>
    </form>
  );
}
