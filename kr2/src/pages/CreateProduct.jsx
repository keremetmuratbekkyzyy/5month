import { Link, useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createProduct } from "../api/products";
import { useStore } from "../store/useStore";
import ProductForm from "../components/ProductForm";

export default function CreateProduct() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const addMyProduct = useStore((state) => state.addMyProduct);

  const mutation = useMutation({
    mutationFn: createProduct,
    onSuccess: (product) => {
      addMyProduct(product.id);
      queryClient.invalidateQueries({ queryKey: ["products"] });
      navigate(`/products/${product.id}`);
    },
  });

  return (
    <>
      <Link className="back" to="/">← В каталог</Link>
      <h1>Создание товара</h1>
      <ProductForm
        onSubmit={(data) => mutation.mutate(data)}
        isPending={mutation.isPending}
        error={mutation.error}
        buttonText="Создать товар"
      />
    </>
  );
}
