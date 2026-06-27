import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useFavoritesStore } from "../store/favoritesStore";
import { fetchProducts } from "../services/products.api";
import type { Perfume } from "../types";
import { ProductGrid } from "../components/product/ProductGrid";
import { Spinner } from "../components/ui/Spinner";

export default function Favorites() {
  const ids = useFavoritesStore((s) => s.ids);
  const [perfumes, setPerfumes] = useState<Perfume[] | null>(null);

  useEffect(() => {
    if (ids.length === 0) {
      setPerfumes([]);
      return;
    }
    fetchProducts({ pageSize: 100 }).then((res) =>
      setPerfumes(res.items.filter((p) => ids.includes(p.id)))
    );
  }, [ids]);

  return (
    <>
      <Helmet>
        <title>Favoritos | Perfumerie</title>
      </Helmet>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl mb-10">Mis favoritos</h1>
        {!perfumes ? (
          <div className="flex justify-center py-24"><Spinner /></div>
        ) : (
          <ProductGrid perfumes={perfumes} />
        )}
      </div>
    </>
  );
}
