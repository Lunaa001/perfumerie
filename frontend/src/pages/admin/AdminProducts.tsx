import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { AdminLayout } from "../../components/admin/AdminLayout";
import { deleteProduct, fetchAdminProducts } from "../../services/products.api";
import type { Perfume } from "../../types";
import { formatCurrency } from "../../utils/formatCurrency";
import { resolveImageUrl } from "../../utils/resolveImageUrl";
import { Button } from "../../components/ui/Button";

export default function AdminProducts() {
  const [products, setProducts] = useState<Perfume[]>([]);

  function load() {
    fetchAdminProducts().then(setProducts);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleDelete(id: string) {
    if (!confirm("¿Eliminar este perfume?")) return;
    await deleteProduct(id);
    load();
  }

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl">Perfumes</h1>
        <Link to="/admin/perfumes/nuevo">
          <Button>
            <span className="flex items-center gap-2"><Plus size={16} /> Nuevo perfume</span>
          </Button>
        </Link>
      </div>

      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-ink/50 border-b border-ink/10">
            <th className="py-3">Producto</th>
            <th className="py-3">Marca</th>
            <th className="py-3">Precio</th>
            <th className="py-3">Stock</th>
            <th className="py-3">Estado</th>
            <th className="py-3" />
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id} className="border-b border-ink/5">
              <td className="py-3 flex items-center gap-3">
                <img src={resolveImageUrl(p.mainImage)} alt="" className="size-10 object-cover bg-ink/5" />
                {p.name}
              </td>
              <td className="py-3">{p.brand.name}</td>
              <td className="py-3">{formatCurrency(p.price)}</td>
              <td className="py-3">{p.stock}</td>
              <td className="py-3">{p.isActive ? "Activo" : "Inactivo"}</td>
              <td className="py-3">
                <div className="flex items-center gap-3">
                  <Link to={`/admin/perfumes/${p.id}/editar`} className="text-ink/50 hover:text-gold-dark">
                    <Pencil size={16} />
                  </Link>
                  <button onClick={() => handleDelete(p.id)} className="text-ink/50 hover:text-red-600">
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AdminLayout>
  );
}
