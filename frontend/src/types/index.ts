export type Gender = "HOMBRE" | "MUJER" | "UNISEX";
export type PerfumeType = "ARABE" | "DISENADOR" | "NICHO";

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logoUrl?: string | null;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface ProductSize {
  id: string;
  ml: number;
  price: string;
  stock: number;
}

export interface ProductImage {
  id: string;
  url: string;
  order: number;
}

export interface Perfume {
  id: string;
  name: string;
  slug: string;
  description: string;
  brandId: string;
  brand: Brand;
  categoryId: string;
  category: Category;
  gender: Gender;
  type: PerfumeType;
  price: string;
  salePrice?: string | null;
  stock: number;
  olfactoryFamily: string;
  topNotes: string;
  heartNotes: string;
  baseNotes: string;
  mainImage: string;
  isFeatured: boolean;
  isActive: boolean;
  isBestSeller: boolean;
  salesCount: number;
  createdAt: string;
  updatedAt: string;
  sizes: ProductSize[];
  images: ProductImage[];
}

export interface PerfumeDetail extends Perfume {
  related: Perfume[];
}

export interface PerfumeListResponse {
  items: Perfume[];
  total: number;
  page: number;
  pageSize: number;
}

export interface SearchSuggestion {
  id: string;
  name: string;
  slug: string;
  brand: string;
  mainImage: string;
  price: string;
}

export interface CartItem {
  perfumeId: string;
  name: string;
  brand: string;
  image: string;
  price: number;
  sizeMl?: number;
  quantity: number;
}

export interface PerfumeFormInput {
  name: string;
  description: string;
  brandId: string;
  categoryId: string;
  gender: Gender;
  type: PerfumeType;
  price: number;
  salePrice?: number | null;
  stock: number;
  olfactoryFamily: string;
  topNotes: string;
  heartNotes: string;
  baseNotes: string;
  mainImage: string;
  isFeatured: boolean;
  isActive: boolean;
  isBestSeller: boolean;
  salesCount: number;
  sizes: { ml: number; price: number; stock: number }[];
  images: string[];
}
