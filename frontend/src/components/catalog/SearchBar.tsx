import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { fetchSearchSuggestions } from "../../services/products.api";
import type { SearchSuggestion } from "../../types";
import { resolveImageUrl } from "../../utils/resolveImageUrl";
import { formatCurrency } from "../../utils/formatCurrency";

export function SearchBar({ onClose }: { onClose?: () => void }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      return;
    }
    const handle = setTimeout(() => {
      fetchSearchSuggestions(query).then((items) => {
        setSuggestions(items);
        setOpen(true);
      });
    }, 300);
    return () => clearTimeout(handle);
  }, [query]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function goToCatalogWithSearch() {
    if (!query.trim()) return;
    navigate(`/catalogo?search=${encodeURIComponent(query)}`);
    setOpen(false);
    onClose?.();
  }

  return (
    <div ref={containerRef} className="relative w-full max-w-md">
      <div className="flex items-center border border-ink/20 px-3 py-2 gap-2">
        <Search size={18} className="text-ink/50" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && goToCatalogWithSearch()}
          placeholder="Buscar perfumes, marcas..."
          className="flex-1 outline-none text-sm bg-transparent"
        />
        {query && (
          <button onClick={() => setQuery("")} aria-label="Limpiar búsqueda">
            <X size={16} className="text-ink/50" />
          </button>
        )}
      </div>

      {open && suggestions.length > 0 && (
        <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-ink/10 shadow-lg z-50 max-h-96 overflow-y-auto">
          {suggestions.map((s) => (
            <button
              key={s.id}
              onClick={() => {
                navigate(`/perfume/${s.slug}`);
                setOpen(false);
                onClose?.();
              }}
              className="flex w-full items-center gap-3 px-4 py-3 hover:bg-ink/5 text-left"
            >
              <img
                src={resolveImageUrl(s.mainImage)}
                alt={s.name}
                className="size-12 object-cover bg-ink/5"
                loading="lazy"
              />
              <div className="flex-1">
                <p className="text-sm font-medium">{s.name}</p>
                <p className="text-xs text-ink/60">{s.brand}</p>
              </div>
              <span className="text-sm text-gold-dark">{formatCurrency(s.price)}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
