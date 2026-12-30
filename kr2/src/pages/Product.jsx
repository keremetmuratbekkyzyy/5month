import { Link, useNavigate, useParams } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getProduct, deleteProduct, getErrorMessage, SURNAME } from "../api/products";
import { useStore } from "../store/useStore";
import ProductImage from "../components/ProductImage";

export default function Product() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const myProducts = useStore((state) => state.myProducts);
  const favorites = useStore((state) => state.favorites);
  const toggleFavorite = useStore((state) => state.toggleFavorite);
  const addToCart = useStore((state) => state.addToCart);
  const removeMyProduct = useStore((state) => state.removeMyProduct);
  const { data: product, isPending, isError, error } = useQuery({
    queryKey: ["product", id],
    queryFn: () => getProduct(id),
  });

  const isMine = product && myProducts.includes(product.id) && product.title.startsWith(SURNAME + " ");
  const mutation = useMutation({
    mutationFn: async () => {
      // Проверяем право на редактирование перед удалением.
      const current = await getProduct(id);
      if (!myProducts.includes(current.id) || !current.title.startsWith(SURNAME + " ")) {
        throw new Error("Можно удалять только свои товары");
      }
      return deleteProduct(id);
    },
    onSuccess: () => {
      removeMyProduct(Number(id));
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.removeQueries({ queryKey: ["product", id] });
      navigate("/");
    },
  });

  if (isPending) return <p className="message">Загрузка товара...</p>;
  if (isError) return <p className="error">{getErrorMessage(error)}. <Link to="/">В каталог</Link></p>;

  const isFavorite = favorites.some((item) => item.id === product.id);

  return (
    <>
      <Link className="back" to="/">← В каталог</Link>
      <div className="product-detail">
        <ProductImage product={product} />
        <div className="detail-info">
          <p className="category">{product.category?.name}</p>
          <h1>{product.title}</h1>
          <p>{product.description}</p>
          <strong className="detail-price">{product.price} $</strong>
          <div className="actions">
            <button onClick={() => addToCart(product)}>В корзину</button>
            <button className="secondary" onClick={() => toggleFavorite(product)}>
              {isFavorite ? "Убрать из избранного" : "В избранное"}
            </button>
          </div>
          {isMine && (
            <div className="actions">
              <Link className="button secondary" to={`/products/${id}/edit`}>Редактировать</Link>
              <button
                className="danger"
                disabled={mutation.isPending}
                onClick={() => {
                  if (window.confirm("Удалить свой товар?")) mutation.mutate();
                }}
              >
                {mutation.isPending ? "Удаление..." : "Удалить"}
              </button>
            </div>
          )}
          {mutation.isError && <p className="error">{getErrorMessage(mutation.error)}</p>}
        </div>
      </div>
    </>
  );
}
