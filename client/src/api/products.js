import axios from "axios";

const apiUrl = axios.create({
  baseURL: "http://localhost:8000/api/products/",
});

export const getProducts = () => apiUrl.get();
export const createProduct = (product) => apiUrl.post("/", product);
export const getProductsById = (id) => apiUrl.get(`${id}`);
export const updateProduct = (id, product) => apiUrl.put(`/${id}/`, product);
export const deleteProduct = (id) => apiUrl.delete(`/${id}/`);
