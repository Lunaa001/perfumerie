import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AdminLayout } from "../../components/admin/AdminLayout";
import { fetchAdminProducts } from "../../services/products.api";
import type { Perfume } from "../../types";

export default function AdminDashboard() {
  const [products, setProducts] = useState<Perfume[]>([]);

  useEffect(() => {
    fetchAdminProducts().then(setProducts);
  }, []);

  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
  const outOfStock = products.filter((p) => p.stock <= 0).length;
  const featured = products.filter((p) => p.isFeatured).length;

  return (
    <AdminLayout>
      <h1 className="font-display text-3xl mb-8">Resumen</h1>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mb-10">
        <div className="border border-ink/10 p-6">
          <p className="text-sm text-ink/50 mb-2">Perfumes totales</p>
          <p className="text-3xl font-display">{products.length}</p>
        </div>
        <div className="border border-ink/10 p-6">
          <p className="text-sm text-ink/50 mb-2">Stock total</p>
          <p className="text-3xl font-display">{totalStock}</p>
        </div>
        <div className="border border-ink/10 p-6">
          <p className="text-sm text-ink/50 mb-2">Agotados</p>
          <p className="text-3xl font-display">{outOfStock}</p>
        </div>
        <div className="border border-ink/10 p-6">
          <p className="text-sm text-ink/50 mb-2">Destacados</p>
          <p className="text-3xl font-display">{featured}</p>
        </div>
      </div>
      <Link to="/admin/perfumes" className="text-gold-dark text-sm uppercase tracking-wider">
        Gestionar perfumes →
      </Link>
    </AdminLayout>
  );
}
