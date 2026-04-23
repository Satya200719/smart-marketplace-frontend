import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../api/productApi";
import { type ProductResponse } from "../types/types";
export const useProducts = (page: number) => {
  return useQuery<ProductResponse, Error>({
    queryKey: ["products", page],
    queryFn: () => getProducts({ page }),
  });
};
