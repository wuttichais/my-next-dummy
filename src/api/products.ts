import api from "./axios";
import type { Product, ProductsResponse } from "@/types/product";

export const getProducts = async (
  limit = 10,
  skip = 0
): Promise<ProductsResponse> => {
  const { data } = await api.get<ProductsResponse>("/products", {
    params: { limit, skip },
  });
  return data;
};

export const getProduct = async (id: number): Promise<Product> => {
  const { data } = await api.get<Product>(`/products/${id}`);
  return data;
};

export const searchProducts = async (
  query: string
): Promise<ProductsResponse> => {
  const { data } = await api.get<ProductsResponse>("/products/search", {
    params: { q: query },
  });
  return data;
};
