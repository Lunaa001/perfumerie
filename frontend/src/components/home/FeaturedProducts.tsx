import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { fetchProducts } from "../../services/products.api";
import type { Perfume } from "../../types";
import { ProductGrid } from "../product/ProductGrid";
import { Spinner } from "../ui/Spinner";

export function FeaturedProducts() {
  const [perfumes, setPerfumes] = useState<Perfume[] | null>(null);

  useEffect(() => {
    fetchProducts({ sort: "newest" }).then((res) =>
      setPerfumes(res.items.filter((p) => p.isFeatured).slice(0, 6))
    );
  }, []);

  return (
    <section className="w-full px-6 lg:px-10 pt-8 pb-24">
      <div className="text-center mb-12">
        <p className="text-gold-dark uppercase tracking-[0.2em] text-xs mb-2">Selección exclusiva</p>
        <h2 className="text-3xl">Productos destacados</h2>
      </div>

      {!perfumes ? (
        <div className="flex justify-center py-16"><Spinner /></div>
      ) : (
        <ProductGrid perfumes={perfumes} />
      )}

      <div className="flex justify-end mt-10">
        <Link
          to="/catalogo"
          className="inline-flex items-center gap-2 text-sm uppercase tracking-wider text-ink hover:text-gold-dark transition-colors"
        >
          Catálogo <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
