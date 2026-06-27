import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { fetchProducts, type ProductFilters } from "../services/products.api";
import type { Perfume } from "../types";
import { Filters } from "../components/catalog/Filters";
import { SortDropdown } from "../components/catalog/SortDropdown";
import { ProductGrid } from "../components/product/ProductGrid";
import { Spinner } from "../components/ui/Spinner";

function paramsToFilters(params: URLSearchParams): ProductFilters {
  const filters: ProductFilters = {};
  if (params.get("gender")) filters.gender = params.get("gender")!;
  if (params.get("type")) filters.type = params.get("type")!;
  if (params.get("brandId")) filters.brandId = params.get("brandId")!;
  if (params.get("categoryId")) filters.categoryId = params.get("categoryId")!;
  if (params.get("minPrice")) filters.minPrice = Number(params.get("minPrice"));
  if (params.get("maxPrice")) filters.maxPrice = Number(params.get("maxPrice"));
  if (params.get("size")) filters.size = Number(params.get("size"));
  if (params.get("inStock")) filters.inStock = true;
  if (params.get("sort")) filters.sort = params.get("sort")!;
  if (params.get("search")) filters.search = params.get("search")!;
  return filters;
}

function filtersToParams(filters: ProductFilters): URLSearchParams {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== "") params.set(key, String(value));
  });
  return params;
}

export default function Catalog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = useMemo(() => paramsToFilters(searchParams), [searchParams]);
  const [perfumes, setPerfumes] = useState<Perfume[] | null>(null);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    setPerfumes(null);
    fetchProducts(filters).then((res) => {
      setPerfumes(res.items);
      setTotal(res.total);
    });
  }, [searchParams]);

  function handleFiltersChange(next: ProductFilters) {
    setSearchParams(filtersToParams(next));
  }

  return (
    <>
      <Helmet>
        <title>Catálogo de Perfumes | Perfumerie</title>
        <meta
          name="description"
          content="Explora nuestro catálogo completo de perfumes de diseñador, árabes y de nicho para hombre, mujer y unisex."
        />
      </Helmet>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <h1 className="text-3xl">Catálogo</h1>
          <SortDropdown
            value={filters.sort}
            onChange={(sort) => handleFiltersChange({ ...filters, sort })}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-12">
          <Filters filters={filters} onChange={handleFiltersChange} />

          <div>
            {!perfumes ? (
              <div className="flex justify-center py-24"><Spinner /></div>
            ) : (
              <>
                <p className="text-sm text-ink/50 mb-6">{total} resultado(s)</p>
                <ProductGrid perfumes={perfumes} />
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
