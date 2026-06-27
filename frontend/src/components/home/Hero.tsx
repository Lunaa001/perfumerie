import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { fetchProducts } from "../../services/products.api";
import { resolveImageUrl } from "../../utils/resolveImageUrl";

const FALLBACK_IMAGE = "/hero-perfume.svg";
const SLIDE_DURATION = 5000;

export function Hero() {
  const [images, setImages] = useState<string[]>([FALLBACK_IMAGE]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    fetchProducts({ sort: "newest", pageSize: 6 }).then((res) => {
      const urls = res.items.map((p) => resolveImageUrl(p.mainImage));
      if (urls.length > 0) setImages(urls);
    });
  }, []);

  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(() => {
      setActiveIndex((i) => (i + 1) % images.length);
    }, SLIDE_DURATION);
    return () => clearInterval(interval);
  }, [images]);

  return (
    <section className="relative h-[85vh] min-h-[560px] flex items-center justify-center bg-ink text-white overflow-hidden">
      <AnimatePresence>
        <motion.div
          key={images[activeIndex]}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 blur-3xl scale-125 opacity-55"
            style={{
              backgroundImage: `url('${images[activeIndex]}')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/70 to-black/90" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/40" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center px-6 max-w-2xl"
      >
        <p className="text-gold uppercase tracking-[0.3em] text-xs mb-6">Perfumería Premium</p>
        <h1 className="font-display text-4xl sm:text-6xl mb-6 leading-tight drop-shadow-lg">
          El arte de la fragancia, en su máxima expresión
        </h1>
        <p className="text-white/80 mb-10 leading-relaxed">
          Descubre nuestra selección exclusiva de perfumes de diseñador, árabes y de nicho,
          curada para quienes entienden que un aroma es una firma.
        </p>
        <Link
          to="/catalogo"
          className="inline-block bg-gold text-ink px-8 py-4 text-sm uppercase tracking-wider hover:bg-white transition-colors"
        >
          Ver catálogo
        </Link>
      </motion.div>

      {images.length > 1 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex gap-2">
          {images.map((img, i) => (
            <button
              key={`${img}-${i}`}
              onClick={() => setActiveIndex(i)}
              aria-label={`Ir a la imagen ${i + 1}`}
              className={`size-1.5 rounded-full transition-colors ${
                i === activeIndex ? "bg-gold" : "bg-white/40"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
