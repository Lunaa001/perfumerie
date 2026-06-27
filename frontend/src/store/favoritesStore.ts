import { create } from "zustand";
import { persist } from "zustand/middleware";

interface FavoritesState {
  ids: string[];
  toggle: (perfumeId: string) => void;
  isFavorite: (perfumeId: string) => boolean;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (perfumeId) =>
        set((state) => ({
          ids: state.ids.includes(perfumeId)
            ? state.ids.filter((id) => id !== perfumeId)
            : [...state.ids, perfumeId],
        })),
      isFavorite: (perfumeId) => get().ids.includes(perfumeId),
    }),
    { name: "perfumerie-favorites" }
  )
);
