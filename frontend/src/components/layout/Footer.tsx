import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-ink text-white mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        <div>
          <h3 className="font-display text-xl mb-4">Perfumerie L'Essence</h3>
          <p className="text-white/60 text-sm leading-relaxed">
            Fragancias de diseñador, árabes y de nicho, seleccionadas para quienes buscan
            exclusividad en cada detalle.
          </p>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-wider text-gold mb-4">Navegación</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link to="/" className="hover:text-gold">Inicio</Link></li>
            <li><Link to="/catalogo" className="hover:text-gold">Catálogo</Link></li>
            <li><Link to="/favoritos" className="hover:text-gold">Favoritos</Link></li>
            <li><Link to="/carrito" className="hover:text-gold">Carrito</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-wider text-gold mb-4">Categorías</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link to="/catalogo?type=ARABE" className="hover:text-gold">Árabes</Link></li>
            <li><Link to="/catalogo?type=DISENADOR" className="hover:text-gold">Diseñador</Link></li>
            <li><Link to="/catalogo?type=NICHO" className="hover:text-gold">Nicho</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-wider text-gold mb-4">Contacto</h4>
          <p className="text-sm text-white/70">Atención y pedidos vía WhatsApp.</p>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Perfumerie. Todos los derechos reservados.
      </div>
    </footer>
  );
}
