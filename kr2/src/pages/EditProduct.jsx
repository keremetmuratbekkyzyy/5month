import { Link, useNavigate, useParams } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getProduct, editProduct, getErrorMessage, SURNAME } from "../api/products";
import { useStore } from "../store/useStore";
import ProductForm from "../components/ProductForm";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const myProducts = useStore((state) => state.myProducts);
  const updateSavedProduct = useStore((state) => state.updateSavedProduct);
  const { data: product, isPending, isError, error } = useQuery({
    queryKey: ["product", id],
    queryFn: () => getProduct(id),
  });

  const mutation = useMutation({
    mutationFn: async (data) => {
      const current = await getProduct(id);
      if (!myProducts.includes(current.id) || !current.title.startsWith(SURNAME + " ")) {
        throw new Error("Можно редактировать только свои товары");
      }
      return editProduct(id, data);
    },
    onSuccess: (data) => {
      updateSavedProduct(data);
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["product", id] });
      navigate(`/products/${id}`);
    },
  });

  if (isPending) return <p className="message">Загрузка товара...</p>;
  if (isError) return <p className="error">{getErrorMessage(error)}</p>;
  if (!myProducts.includes(product.id) || !product.title.startsWith(SURNAME + " ")) {
    return <p className="error">Вы можете редактировать только товары, созданные вами в этом браузере. <Link to="/">В каталог</Link></p>;
  }

  return (
    <>
      <Link className="back" to={`/products/${id}`}>← К товару</Link>
      <h1>Редактирование товара</h1>
      <ProductForm
        key={id}
        product={product}
        onSubmit={(data) => mutation.mutate(data)}
        isPending={mutation.isPending}
        error={mutation.error}
        buttonText="Сохранить изменения"
      />
    </>
  );
}
