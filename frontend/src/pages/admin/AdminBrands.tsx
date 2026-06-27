import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { AdminLayout } from "../../components/admin/AdminLayout";
import { createBrand, deleteBrand, fetchBrands } from "../../services/brands.api";
import type { Brand } from "../../types";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";

export default function AdminBrands() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [name, setName] = useState("");

  function load() {
    fetchBrands().then(setBrands);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleCreate() {
    if (!name.trim()) return;
    await createBrand(name);
    setName("");
    load();
  }

  async function handleDelete(id: string) {
    try {
      await deleteBrand(id);
      load();
    } catch {
      alert("No se puede eliminar: la marca tiene perfumes asociados.");
    }
  }

  return (
    <AdminLayout>
      <h1 className="font-display text-3xl mb-8">Marcas</h1>

      <div className="flex gap-3 mb-8 max-w-md">
        <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nombre de la marca" />
        <Button onClick={handleCreate}>Agregar</Button>
      </div>

      <div className="divide-y divide-ink/10 max-w-md">
        {brands.map((b) => (
          <div key={b.id} className="flex items-center justify-between py-3">
            <span>{b.name}</span>
            <button onClick={() => handleDelete(b.id)} className="text-ink/40 hover:text-red-600">
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
