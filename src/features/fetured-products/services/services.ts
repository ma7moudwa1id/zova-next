import { apiClient } from "@/services/apiClient";
import { AxiosRequestConfig } from "axios";
import { ProductResponse } from "../types/types";

export type getAllProductsReturn = {
  data: ProductResponse[];
  pages?: number;
  error?: any;
};

export async function getAllProducts(
  limit?: number,
  page?: number,
): Promise<getAllProductsReturn> {
  try {
    const options: AxiosRequestConfig = {
      url: `/products?limit=${limit}&page=${page}`,
      method: "GET",
    };

    const { data } = await apiClient.request(options);

    return { data: data.data, pages: data.metadata.numberOfPages };
  } catch (error) {
    return {
      data: [],
      error,
    };
  }
}
