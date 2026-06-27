import { api } from "./api";

export interface LoginResponse {
  token: string;
  admin: { id: string; email: string };
}

export async function adminLogin(email: string, password: string) {
  const { data } = await api.post<LoginResponse>("/admin/login", { email, password });
  return data;
}
