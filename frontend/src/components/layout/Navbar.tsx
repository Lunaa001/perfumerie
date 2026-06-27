import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Heart, LogIn, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useCartStore } from "../../store/cartStore";
import { useFavoritesStore } from "../../store/favoritesStore";
import { SearchBar } from "../catalog/SearchBar";
import { AdminLoginModal } from "../admin/AdminLoginModal";

const links = [
  { to: "/", label: "Inicio" },
  { to: "/catalogo", label: "Catálogo" },
  { to: "/catalogo?gender=HOMBRE", label: "Hombre" },
  { to: "/catalogo?gender=MUJER", label: "Mujer" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const cartCount = useCartStore((s) => s.items.reduce((sum, i) => sum + i.quantity, 0));
  const favoritesCount = useFavoritesStore((s) => s.ids.length);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white border-b border-ink/10">
      <div className="w-full px-6 lg:px-12 h-20 flex items-center justify-between gap-6">
        <Link to="/" className="flex flex-col items-start shrink-0 leading-none">
          <span className="font-display text-2xl lg:text-3xl text-ink tracking-wide">L'Essence</span>
          <span className="text-[10px] lg:text-xs uppercase tracking-[0.25em] text-ink/50 mt-0.5">
            Perfumerie
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-10">
          {links.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              className="text-base uppercase tracking-wider text-ink/80 hover:text-gold-dark transition-colors"
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block flex-1 max-w-md">
          <SearchBar />
        </div>

        <div className="flex items-center gap-5">
          <button
            className="lg:hidden"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Buscar"
          >
            <Search size={22} />
          </button>
          <Link to="/favoritos" className="relative" aria-label="Favoritos">
            <Heart size={22} />
            {favoritesCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-gold text-ink text-[10px] size-4 rounded-full flex items-center justify-center">
                {favoritesCount}
              </span>
            )}
          </Link>
          <Link to="/carrito" className="relative" aria-label="Carrito">
            <ShoppingBag size={22} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-ink text-white text-[10px] size-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
          <button
            onClick={() => setLoginOpen(true)}
            aria-label="Acceso administrador"
            className="text-ink/50 hover:text-gold-dark transition-colors"
          >
            <LogIn size={22} />
          </button>
          <button
            className="lg:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menú"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="lg:hidden border-t border-ink/10 px-4 py-3">
          <SearchBar onClose={() => setSearchOpen(false)} />
        </div>
      )}

      {menuOpen && (
        <nav className="lg:hidden border-t border-ink/10 flex flex-col px-4 py-4 gap-3">
          {links.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className="text-base uppercase tracking-wider text-ink/80"
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      )}

      <AdminLoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
    </header>
  );
}
