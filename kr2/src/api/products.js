import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3001/api/v1",
  timeout: 15000,
});

export const SURNAME = "Muratbekova";

export const getProducts = async (params) => {
  const { data } = await api.get("/products", { params });
  return data;
};

export const getProduct = async (id) => {
  const { data } = await api.get(`/products/${id}`);
  return data;
};

export const getCategories = async () => {
  const { data } = await api.get("/categories");
  return data;
};

export const createProduct = async (product) => {
  const { data } = await api.post("/products/", product);
  return data;
};

export const editProduct = async (id, product) => {
  const { data } = await api.put(`/products/${id}`, product);
  return data;
};

export const deleteProduct = async (id) => {
  const { data } = await api.delete(`/products/${id}`);
  return data;
};

export function getErrorMessage(error) {
  const message = error?.response?.data?.message;
  return Array.isArray(message)
    ? message.join(". ")
    : message || error?.message || "Не удалось выполнить запрос";
}
