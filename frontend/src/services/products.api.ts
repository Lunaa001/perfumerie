import { api } from "./api";
import type {
  Perfume,
  PerfumeDetail,
  PerfumeFormInput,
  PerfumeListResponse,
  SearchSuggestion,
} from "../types";

export interface ProductFilters {
  gender?: string;
  type?: string;
  brandId?: string;
  categoryId?: string;
  minPrice?: number;
  maxPrice?: number;
  size?: number;
  inStock?: boolean;
  sort?: string;
  search?: string;
  page?: number;
  pageSize?: number;
}

export async function fetchProducts(filters: ProductFilters = {}) {
  const params: Record<string, string> = {};
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== "" && value !== null) {
      params[key] = String(value);
    }
  });
  const { data } = await api.get<PerfumeListResponse>("/products", { params });
  return data;
}

export async function fetchProductBySlug(slug: string) {
  const { data } = await api.get<PerfumeDetail>(`/products/${slug}`);
  return data;
}

export async function fetchSearchSuggestions(q: string) {
  const { data } = await api.get<SearchSuggestion[]>("/products/search", {
    params: { q },
  });
  return data;
}

export async function fetchAdminProducts() {
  const { data } = await api.get<Perfume[]>("/products/admin/all");
  return data;
}

export async function createProduct(payload: PerfumeFormInput) {
  const { data } = await api.post<Perfume>("/products", payload);
  return data;
}

export async function updateProduct(id: string, payload: Partial<PerfumeFormInput>) {
  const { data } = await api.put<Perfume>(`/products/${id}`, payload);
  return data;
}

export async function deleteProduct(id: string) {
  await api.delete(`/products/${id}`);
}
