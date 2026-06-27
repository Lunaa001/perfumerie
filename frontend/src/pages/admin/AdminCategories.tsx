import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { AdminLayout } from "../../components/admin/AdminLayout";
import { createCategory, deleteCategory, fetchCategories } from "../../services/categories.api";
import type { Category } from "../../types";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";

export default function AdminCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState("");

  function load() {
    fetchCategories().then(setCategories);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleCreate() {
    if (!name.trim()) return;
    await createCategory(name);
    setName("");
    load();
  }

  async function handleDelete(id: string) {
    try {
      await deleteCategory(id);
      load();
    } catch {
      alert("No se puede eliminar: la categoría tiene perfumes asociados.");
    }
  }

  return (
    <AdminLayout>
      <h1 className="font-display text-3xl mb-8">Categorías</h1>

      <div className="flex gap-3 mb-8 max-w-md">
        <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nombre de la categoría" />
        <Button onClick={handleCreate}>Agregar</Button>
      </div>

      <div className="divide-y divide-ink/10 max-w-md">
        {categories.map((c) => (
          <div key={c.id} className="flex items-center justify-between py-3">
            <span>{c.name}</span>
            <button onClick={() => handleDelete(c.id)} className="text-ink/40 hover:text-red-600">
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
