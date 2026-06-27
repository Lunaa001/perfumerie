import { Link } from "react-router-dom";
import { Heart, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";
import type { Perfume } from "../../types";
import { resolveImageUrl } from "../../utils/resolveImageUrl";
import { formatCurrency } from "../../utils/formatCurrency";
import { getBadges } from "../../utils/badges";
import { Badge } from "../ui/Badge";
import { useCartStore } from "../../store/cartStore";
import { useFavoritesStore } from "../../store/favoritesStore";

export function ProductCard({ perfume }: { perfume: Perfume }) {
  const addItem = useCartStore((s) => s.addItem);
  const toggleFavorite = useFavoritesStore((s) => s.toggle);
  const isFavorite = useFavoritesStore((s) => s.isFavorite(perfume.id));
  const badges = getBadges(perfume);
  const displayPrice = perfume.salePrice ?? perfume.price;

  function handleAddToCart() {
    addItem({
      perfumeId: perfume.id,
      name: perfume.name,
      brand: perfume.brand.name,
      image: perfume.mainImage,
      price: Number(displayPrice),
      quantity: 1,
    });
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="group relative flex flex-col"
    >
      <div className="bg-gray-200/50 p-3">
        <Link to={`/perfume/${perfume.slug}`} className="relative block overflow-hidden bg-ink/5 aspect-[3/4]">
          <img
            src={resolveImageUrl(perfume.mainImage)}
            alt={perfume.name}
            loading="lazy"
            width={400}
            height={533}
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {badges.map((b) => (
              <Badge key={b.label} tone={b.tone}>{b.label}</Badge>
            ))}
          </div>
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleFavorite(perfume.id);
            }}
            aria-label="Agregar a favoritos"
            className="absolute top-3 right-3 bg-white/90 p-2 rounded-full hover:bg-white"
          >
            <Heart size={16} className={isFavorite ? "fill-gold text-gold" : "text-ink"} />
          </button>
        </Link>
      </div>

      <div className="mt-4 flex flex-col gap-1">
        <p className="text-xs uppercase tracking-wider text-ink/50">{perfume.brand.name}</p>
        <Link to={`/perfume/${perfume.slug}`}>
          <h3 className="font-display text-lg leading-snug hover:text-gold-dark transition-colors">
            {perfume.name}
          </h3>
        </Link>
        <p className="text-xs text-ink/50 capitalize">
          {perfume.gender.toLowerCase()} · {perfume.stock > 0 ? "En stock" : "Sin stock"}
        </p>

        <div className="flex items-center justify-between mt-2">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-lg">{formatCurrency(displayPrice)}</span>
            {perfume.salePrice && (
              <span className="text-sm text-ink/40 line-through">{formatCurrency(perfume.price)}</span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            disabled={perfume.stock <= 0}
            aria-label="Agregar al carrito"
            className="p-2 border border-ink/20 hover:bg-ink hover:text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ShoppingBag size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
