import { mockProducts } from "../features/products/data/mockProducts";
import type { ProductResponse, Product } from "../types/types";

export const getProducts = async ({
  page = 1,
  limit = 6,
}: {
  page?: number;
  limit?: number;
}): Promise<ProductResponse> => {
  return new Promise<ProductResponse>((resolve) => {
    setTimeout(() => {
      const start = (page - 1) * limit;
      const end = start + limit;

      resolve({
        products: mockProducts.slice(start, end),
        total: mockProducts.length,
        page,
        limit,
      });
    }, 1000);
  });
};

export const getProductById = async (
  id: string,
): Promise<Product | undefined> => {
  return new Promise<Product | undefined>((resolve) => {
    setTimeout(() => {
      const product = mockProducts.find((p) => p.id === id);
      resolve(product);
    }, 500);
  });
};
