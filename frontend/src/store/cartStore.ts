import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem } from "../types";

interface CartState {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (perfumeId: string, sizeMl?: number) => void;
  updateQuantity: (perfumeId: string, sizeMl: number | undefined, quantity: number) => void;
  clear: () => void;
  total: () => number;
}

function sameLine(a: CartItem, perfumeId: string, sizeMl?: number) {
  return a.perfumeId === perfumeId && a.sizeMl === sizeMl;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) =>
        set((state) => {
          const existing = state.items.find((i) => sameLine(i, item.perfumeId, item.sizeMl));
          if (existing) {
            return {
              items: state.items.map((i) =>
                sameLine(i, item.perfumeId, item.sizeMl)
                  ? { ...i, quantity: i.quantity + item.quantity }
                  : i
              ),
            };
          }
          return { items: [...state.items, item] };
        }),
      removeItem: (perfumeId, sizeMl) =>
        set((state) => ({
          items: state.items.filter((i) => !sameLine(i, perfumeId, sizeMl)),
        })),
      updateQuantity: (perfumeId, sizeMl, quantity) =>
        set((state) => ({
          items: state.items
            .map((i) => (sameLine(i, perfumeId, sizeMl) ? { ...i, quantity } : i))
            .filter((i) => i.quantity > 0),
        })),
      clear: () => set({ items: [] }),
      total: () => get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    }),
    { name: "perfumerie-cart" }
  )
);
