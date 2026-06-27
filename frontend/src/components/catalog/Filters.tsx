import { useEffect, useState } from "react";
import { fetchBrands } from "../../services/brands.api";
import { fetchCategories } from "../../services/categories.api";
import type { Brand, Category } from "../../types";
import type { ProductFilters } from "../../services/products.api";

interface FiltersProps {
  filters: ProductFilters;
  onChange: (filters: ProductFilters) => void;
}

const genders = [
  { value: "HOMBRE", label: "Hombre" },
  { value: "MUJER", label: "Mujer" },
  { value: "UNISEX", label: "Unisex" },
];

const types = [
  { value: "ARABE", label: "Árabes" },
  { value: "DISENADOR", label: "Diseñador" },
  { value: "NICHO", label: "Nicho" },
];

const sizes = [50, 60, 75, 80, 90, 100, 105];

export function Filters({ filters, onChange }: FiltersProps) {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    fetchBrands().then(setBrands);
    fetchCategories().then(setCategories);
  }, []);

  function set<K extends keyof ProductFilters>(key: K, value: ProductFilters[K]) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <aside className="flex flex-col gap-8 text-sm">
      <div>
        <h4 className="uppercase tracking-wider text-xs text-ink/50 mb-3">Género</h4>
        <div className="flex flex-col gap-2">
          {genders.map((g) => (
            <label key={g.value} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="gender"
                checked={filters.gender === g.value}
                onChange={() => set("gender", g.value)}
              />
              {g.label}
            </label>
          ))}
          {filters.gender && (
            <button onClick={() => set("gender", undefined)} className="text-xs text-gold-dark text-left">
              Quitar filtro
            </button>
          )}
        </div>
      </div>

      <div>
        <h4 className="uppercase tracking-wider text-xs text-ink/50 mb-3">Tipo</h4>
        <div className="flex flex-col gap-2">
          {types.map((t) => (
            <label key={t.value} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="type"
                checked={filters.type === t.value}
                onChange={() => set("type", t.value)}
              />
              {t.label}
            </label>
          ))}
          {filters.type && (
            <button onClick={() => set("type", undefined)} className="text-xs text-gold-dark text-left">
              Quitar filtro
            </button>
          )}
        </div>
      </div>

      <div>
        <h4 className="uppercase tracking-wider text-xs text-ink/50 mb-3">Marca</h4>
        <select
          value={filters.brandId ?? ""}
          onChange={(e) => set("brandId", e.target.value || undefined)}
          className="w-full border border-ink/20 px-3 py-2"
        >
          <option value="">Todas</option>
          {brands.map((b) => (
            <option key={b.id} value={b.id}>{b.name}</option>
          ))}
        </select>
      </div>

      <div>
        <h4 className="uppercase tracking-wider text-xs text-ink/50 mb-3">Categoría</h4>
        <select
          value={filters.categoryId ?? ""}
          onChange={(e) => set("categoryId", e.target.value || undefined)}
          className="w-full border border-ink/20 px-3 py-2"
        >
          <option value="">Todas</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      <div>
        <h4 className="uppercase tracking-wider text-xs text-ink/50 mb-3">Precio</h4>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={filters.minPrice ?? ""}
            onChange={(e) => set("minPrice", e.target.value ? Number(e.target.value) : undefined)}
            className="w-full border border-ink/20 px-3 py-2"
          />
          <span>-</span>
          <input
            type="number"
            placeholder="Max"
            value={filters.maxPrice ?? ""}
            onChange={(e) => set("maxPrice", e.target.value ? Number(e.target.value) : undefined)}
            className="w-full border border-ink/20 px-3 py-2"
          />
        </div>
      </div>

      <div>
        <h4 className="uppercase tracking-wider text-xs text-ink/50 mb-3">Tamaño (ml)</h4>
        <select
          value={filters.size ?? ""}
          onChange={(e) => set("size", e.target.value ? Number(e.target.value) : undefined)}
          className="w-full border border-ink/20 px-3 py-2"
        >
          <option value="">Todos</option>
          {sizes.map((s) => (
            <option key={s} value={s}>{s}ml</option>
          ))}
        </select>
      </div>

      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={filters.inStock ?? false}
          onChange={(e) => set("inStock", e.target.checked || undefined)}
        />
        Solo disponibles
      </label>

      <button
        onClick={() => onChange({})}
        className="text-xs uppercase tracking-wider text-ink/50 hover:text-gold-dark text-left"
      >
        Limpiar filtros
      </button>
    </aside>
  );
}
