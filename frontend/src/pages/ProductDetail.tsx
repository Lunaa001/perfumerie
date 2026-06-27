import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Heart, ShoppingBag } from "lucide-react";
import { fetchProductBySlug } from "../services/products.api";
import type { PerfumeDetail } from "../types";
import { resolveImageUrl } from "../utils/resolveImageUrl";
import { formatCurrency } from "../utils/formatCurrency";
import { getBadges } from "../utils/badges";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Spinner } from "../components/ui/Spinner";
import { RelatedProducts } from "../components/product/RelatedProducts";
import { useCartStore } from "../store/cartStore";
import { useFavoritesStore } from "../store/favoritesStore";

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [perfume, setPerfume] = useState<PerfumeDetail | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSizeId, setSelectedSizeId] = useState<string | null>(null);

  const addItem = useCartStore((s) => s.addItem);
  const toggleFavorite = useFavoritesStore((s) => s.toggle);
  const isFavorite = useFavoritesStore((s) => s.isFavorite(perfume?.id ?? ""));

  useEffect(() => {
    if (!slug) return;
    setPerfume(null);
    setActiveImage(0);
    setSelectedSizeId(null);
    fetchProductBySlug(slug).then(setPerfume);
  }, [slug]);

  if (!perfume) {
    return (
      <div className="flex justify-center py-32">
        <Spinner />
      </div>
    );
  }

  const images = perfume.images.length > 0 ? perfume.images : [{ id: "main", url: perfume.mainImage, order: 0 }];
  const selectedSize = perfume.sizes.find((s) => s.id === selectedSizeId) ?? perfume.sizes[0];
  const displayPrice = selectedSize?.price ?? perfume.salePrice ?? perfume.price;
  const availableStock = selectedSize?.stock ?? perfume.stock;
  const badges = getBadges(perfume);

  function handleAddToCart() {
    addItem({
      perfumeId: perfume!.id,
      name: perfume!.name,
      brand: perfume!.brand.name,
      image: perfume!.mainImage,
      price: Number(displayPrice),
      sizeMl: selectedSize?.ml,
      quantity: 1,
    });
  }

  return (
    <>
      <Helmet>
        <title>{`${perfume.name} - ${perfume.brand.name} | Perfumerie`}</title>
        <meta name="description" content={perfume.description.slice(0, 160)} />
        <meta property="og:title" content={`${perfume.name} - ${perfume.brand.name}`} />
        <meta property="og:description" content={perfume.description.slice(0, 160)} />
        <meta property="og:image" content={resolveImageUrl(perfume.mainImage)} />
        <meta property="og:type" content="product" />
      </Helmet>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <div className="aspect-[3/4] bg-ink/5 overflow-hidden mb-4">
              <img
                src={resolveImageUrl(images[activeImage].url)}
                alt={perfume.name}
                className="size-full object-cover"
              />
            </div>
            {images.length > 1 && (
              <div className="flex gap-3">
                {images.map((img, i) => (
                  <button
                    key={img.id}
                    onClick={() => setActiveImage(i)}
                    className={`size-16 bg-ink/5 overflow-hidden border ${
                      i === activeImage ? "border-gold" : "border-transparent"
                    }`}
                  >
                    <img src={resolveImageUrl(img.url)} alt="" className="size-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <div className="flex flex-wrap gap-2 mb-4">
              {badges.map((b) => (
                <Badge key={b.label} tone={b.tone}>{b.label}</Badge>
              ))}
            </div>

            <p className="text-sm uppercase tracking-wider text-ink/50 mb-2">{perfume.brand.name}</p>
            <h1 className="font-display text-4xl mb-4">{perfume.name}</h1>
            <p className="text-sm text-ink/50 capitalize mb-6">
              {perfume.gender.toLowerCase()} · {perfume.olfactoryFamily}
            </p>

            <div className="flex items-baseline gap-3 mb-8">
              <span className="font-display text-3xl">{formatCurrency(displayPrice)}</span>
              {perfume.salePrice && !selectedSize && (
                <span className="text-lg text-ink/40 line-through">{formatCurrency(perfume.price)}</span>
              )}
            </div>

            <p className="text-ink/70 leading-relaxed mb-8">{perfume.description}</p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 text-sm">
              <div>
                <p className="text-ink/50 mb-1">Notas de salida</p>
                <p>{perfume.topNotes}</p>
              </div>
              <div>
                <p className="text-ink/50 mb-1">Notas de corazón</p>
                <p>{perfume.heartNotes}</p>
              </div>
              <div>
                <p className="text-ink/50 mb-1">Notas de fondo</p>
                <p>{perfume.baseNotes}</p>
              </div>
            </div>

            {perfume.sizes.length > 0 && (
              <div className="mb-8">
                <p className="text-sm text-ink/50 mb-3">Tamaño</p>
                <div className="flex gap-2 flex-wrap">
                  {perfume.sizes.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setSelectedSizeId(s.id)}
                      disabled={s.stock <= 0}
                      className={`px-4 py-2 border text-sm disabled:opacity-30 disabled:cursor-not-allowed ${
                        (selectedSizeId ?? perfume.sizes[0].id) === s.id
                          ? "border-ink bg-ink text-white"
                          : "border-ink/20"
                      }`}
                    >
                      {s.ml}ml
                    </button>
                  ))}
                </div>
              </div>
            )}

            <p className="text-sm text-ink/50 mb-6">
              {availableStock > 0 ? `${availableStock} unidades disponibles` : "Sin stock"}
            </p>

            <div className="flex gap-4">
              <Button onClick={handleAddToCart} disabled={availableStock <= 0} className="flex-1">
                <span className="flex items-center justify-center gap-2">
                  <ShoppingBag size={18} /> Agregar al carrito
                </span>
              </Button>
              <button
                onClick={() => toggleFavorite(perfume.id)}
                aria-label="Agregar a favoritos"
                className="px-4 border border-ink/20 hover:bg-ink hover:text-white transition-colors"
              >
                <Heart size={18} className={isFavorite ? "fill-gold text-gold" : ""} />
              </button>
            </div>
          </div>
        </div>

        <RelatedProducts perfumes={perfume.related} />
      </div>
    </>
  );
}
