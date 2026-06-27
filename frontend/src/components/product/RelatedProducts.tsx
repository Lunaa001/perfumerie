import type { Perfume } from "../../types";
import { ProductGrid } from "./ProductGrid";

export function RelatedProducts({ perfumes }: { perfumes: Perfume[] }) {
  if (perfumes.length === 0) return null;

  return (
    <section className="mt-24">
      <h2 className="text-2xl mb-8">También te puede interesar</h2>
      <ProductGrid perfumes={perfumes} />
    </section>
  );
}
