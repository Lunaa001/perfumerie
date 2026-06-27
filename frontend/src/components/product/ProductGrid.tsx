import type { Perfume } from "../../types";
import { ProductCard } from "./ProductCard";

export function ProductGrid({ perfumes }: { perfumes: Perfume[] }) {
  if (perfumes.length === 0) {
    return (
      <p className="text-center text-ink/50 py-24">
        No se encontraron perfumes con los filtros seleccionados.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-x-6 gap-y-12">
      {perfumes.map((perfume) => (
        <ProductCard key={perfume.id} perfume={perfume} />
      ))}
    </div>
  );
}
