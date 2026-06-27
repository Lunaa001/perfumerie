import type { ReactNode } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { useAdminAuthStore } from "../../store/adminAuthStore";

const links = [
  { to: "/admin", label: "Resumen" },
  { to: "/admin/perfumes", label: "Perfumes" },
  { to: "/admin/marcas", label: "Marcas" },
  { to: "/admin/categorias", label: "Categorías" },
];

export function AdminLayout({ children }: { children: ReactNode }) {
  const logout = useAdminAuthStore((s) => s.logout);
  const email = useAdminAuthStore((s) => s.email);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/admin/login");
  }

  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-ink text-white flex flex-col p-6">
        <Link to="/" className="font-display text-xl mb-10">Perfumerie L'Essence</Link>
        <nav className="flex flex-col gap-4 flex-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end
              className={({ isActive }) =>
                `text-sm uppercase tracking-wider ${isActive ? "text-gold" : "text-white/70"}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="text-xs text-white/40 mb-4">{email}</div>
        <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-white/70 hover:text-gold">
          <LogOut size={16} /> Cerrar sesión
        </button>
      </aside>
      <main className="flex-1 p-10 bg-white overflow-y-auto">{children}</main>
    </div>
  );
}
