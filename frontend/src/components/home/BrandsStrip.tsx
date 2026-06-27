import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchBrands } from "../../services/brands.api";
import type { Brand } from "../../types";

export function BrandsStrip() {
  const [brands, setBrands] = useState<Brand[]>([]);

  useEffect(() => {
    fetchBrands().then(setBrands);
  }, []);

  if (brands.length === 0) return null;

  return (
    <section className="bg-ink/[0.03] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl mb-10">Marcas más vendidas</h2>
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-6">
          {brands.map((brand) => (
            <Link
              key={brand.id}
              to={`/catalogo?brandId=${brand.id}`}
              className="font-display text-xl text-ink/60 hover:text-gold-dark transition-colors"
            >
              {brand.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
