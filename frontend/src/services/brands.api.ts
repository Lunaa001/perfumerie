import { api } from "./api";
import type { Brand } from "../types";

export async function fetchBrands() {
  const { data } = await api.get<Brand[]>("/brands");
  return data;
}

export async function createBrand(name: string) {
  const { data } = await api.post<Brand>("/brands", { name });
  return data;
}

export async function updateBrand(id: string, name: string) {
  const { data } = await api.put<Brand>(`/brands/${id}`, { name });
  return data;
}

export async function deleteBrand(id: string) {
  await api.delete(`/brands/${id}`);
}
