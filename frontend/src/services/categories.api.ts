import { api } from "./api";
import type { Category } from "../types";

export async function fetchCategories() {
  const { data } = await api.get<Category[]>("/categories");
  return data;
}

export async function createCategory(name: string) {
  const { data } = await api.post<Category>("/categories", { name });
  return data;
}

export async function updateCategory(id: string, name: string) {
  const { data } = await api.put<Category>(`/categories/${id}`, { name });
  return data;
}

export async function deleteCategory(id: string) {
  await api.delete(`/categories/${id}`);
}
