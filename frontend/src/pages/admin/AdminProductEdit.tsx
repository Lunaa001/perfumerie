import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Plus, Trash2 } from "lucide-react";
import { AdminLayout } from "../../components/admin/AdminLayout";
import { ImageUploader } from "../../components/admin/ImageUploader";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { fetchBrands } from "../../services/brands.api";
import { fetchCategories } from "../../services/categories.api";
import {
  createProduct,
  fetchAdminProducts,
  updateProduct,
} from "../../services/products.api";
import type { Brand, Category, Gender, Perfume, PerfumeFormInput, PerfumeType } from "../../types";

const emptyForm: PerfumeFormInput = {
  name: "",
  description: "",
  brandId: "",
  categoryId: "",
  gender: "UNISEX",
  type: "DISENADOR",
  price: 0,
  salePrice: null,
  stock: 0,
  olfactoryFamily: "",
  topNotes: "",
  heartNotes: "",
  baseNotes: "",
  mainImage: "",
  isFeatured: false,
  isActive: true,
  isBestSeller: false,
  salesCount: 0,
  sizes: [{ ml: 100, price: 0, stock: 0 }],
  images: [],
};

function toFormInput(p: Perfume): PerfumeFormInput {
  return {
    name: p.name,
    description: p.description,
    brandId: p.brandId,
    categoryId: p.categoryId,
    gender: p.gender,
    type: p.type,
    price: Number(p.price),
    salePrice: p.salePrice ? Number(p.salePrice) : null,
    stock: p.stock,
    olfactoryFamily: p.olfactoryFamily,
    topNotes: p.topNotes,
    heartNotes: p.heartNotes,
    baseNotes: p.baseNotes,
    mainImage: p.mainImage,
    isFeatured: p.isFeatured,
    isActive: p.isActive,
    isBestSeller: p.isBestSeller,
    salesCount: p.salesCount,
    sizes: p.sizes.map((s) => ({ ml: s.ml, price: Number(s.price), stock: s.stock })),
    images: p.images.map((i) => i.url),
  };
}

export default function AdminProductEdit() {
  const { id } = useParams<{ id: string }>();
  const isEditing = Boolean(id);
  const navigate = useNavigate();

  const [brands, setBrands] = useState<Brand[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState<PerfumeFormInput>(emptyForm);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchBrands().then(setBrands);
    fetchCategories().then(setCategories);
  }, []);

  useEffect(() => {
    if (!id) return;
    fetchAdminProducts().then((products) => {
      const existing = products.find((p) => p.id === id);
      if (existing) setForm(toFormInput(existing));
    });
  }, [id]);

  function set<K extends keyof PerfumeFormInput>(key: K, value: PerfumeFormInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function updateSize(index: number, patch: Partial<PerfumeFormInput["sizes"][number]>) {
    setForm((prev) => ({
      ...prev,
      sizes: prev.sizes.map((s, i) => (i === index ? { ...s, ...patch } : s)),
    }));
  }

  function addSize() {
    setForm((prev) => ({ ...prev, sizes: [...prev.sizes, { ml: 100, price: 0, stock: 0 }] }));
  }

  function removeSize(index: number) {
    setForm((prev) => ({ ...prev, sizes: prev.sizes.filter((_, i) => i !== index) }));
  }

  async function handleSubmit() {
    setSaving(true);
    try {
      if (isEditing && id) {
        await updateProduct(id, form);
      } else {
        await createProduct(form);
      }
      navigate("/admin/perfumes");
    } finally {
      setSaving(false);
    }
  }

  return (
    <AdminLayout>
      <h1 className="font-display text-3xl mb-8">{isEditing ? "Editar perfume" : "Nuevo perfume"}</h1>

      <div className="max-w-3xl flex flex-col gap-8">
        <div className="grid grid-cols-2 gap-4">
          <Input label="Nombre" value={form.name} onChange={(e) => set("name", e.target.value)} />
          <Input
            label="Familia olfativa"
            value={form.olfactoryFamily}
            onChange={(e) => set("olfactoryFamily", e.target.value)}
          />
        </div>

        <div>
          <label className="text-sm text-ink/70 mb-1.5 block">Descripción</label>
          <textarea
            value={form.description}
            onChange={(e) => set("description", e.target.value)}
            rows={4}
            className="w-full border border-ink/20 px-4 py-2.5 text-sm focus:outline-none focus:border-gold"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-ink/70 mb-1.5 block">Marca</label>
            <select
              value={form.brandId}
              onChange={(e) => set("brandId", e.target.value)}
              className="w-full border border-ink/20 px-3 py-2.5"
            >
              <option value="">Seleccionar</option>
              {brands.map((b) => (
                <option key={b.id} value={b.id}>{b.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm text-ink/70 mb-1.5 block">Categoría</label>
            <select
              value={form.categoryId}
              onChange={(e) => set("categoryId", e.target.value)}
              className="w-full border border-ink/20 px-3 py-2.5"
            >
              <option value="">Seleccionar</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-ink/70 mb-1.5 block">Género</label>
            <select
              value={form.gender}
              onChange={(e) => set("gender", e.target.value as Gender)}
              className="w-full border border-ink/20 px-3 py-2.5"
            >
              <option value="HOMBRE">Hombre</option>
              <option value="MUJER">Mujer</option>
              <option value="UNISEX">Unisex</option>
            </select>
          </div>
          <div>
            <label className="text-sm text-ink/70 mb-1.5 block">Tipo</label>
            <select
              value={form.type}
              onChange={(e) => set("type", e.target.value as PerfumeType)}
              className="w-full border border-ink/20 px-3 py-2.5"
            >
              <option value="ARABE">Árabe</option>
              <option value="DISENADOR">Diseñador</option>
              <option value="NICHO">Nicho</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <Input
            label="Precio base"
            type="number"
            value={form.price}
            onChange={(e) => set("price", Number(e.target.value))}
          />
          <Input
            label="Precio oferta (opcional)"
            type="number"
            value={form.salePrice ?? ""}
            onChange={(e) => set("salePrice", e.target.value ? Number(e.target.value) : null)}
          />
          <Input
            label="Stock total"
            type="number"
            value={form.stock}
            onChange={(e) => set("stock", Number(e.target.value))}
          />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <Input
            label="Notas de salida"
            value={form.topNotes}
            onChange={(e) => set("topNotes", e.target.value)}
          />
          <Input
            label="Notas de corazón"
            value={form.heartNotes}
            onChange={(e) => set("heartNotes", e.target.value)}
          />
          <Input
            label="Notas de fondo"
            value={form.baseNotes}
            onChange={(e) => set("baseNotes", e.target.value)}
          />
        </div>

        <div>
          <label className="text-sm text-ink/70 mb-1.5 block">Imagen principal</label>
          <ImageUploader
            images={form.mainImage ? [form.mainImage] : []}
            onChange={(images) => set("mainImage", images[0] ?? "")}
          />
        </div>

        <div>
          <label className="text-sm text-ink/70 mb-1.5 block">Galería de imágenes</label>
          <ImageUploader images={form.images} onChange={(images) => set("images", images)} multiple />
        </div>

        <div>
          <label className="text-sm text-ink/70 mb-2 block">Tamaños disponibles</label>
          <div className="flex flex-col gap-3">
            {form.sizes.map((size, i) => (
              <div key={i} className="flex items-center gap-3">
                <Input
                  type="number"
                  placeholder="ml"
                  value={size.ml}
                  onChange={(e) => updateSize(i, { ml: Number(e.target.value) })}
                  className="w-24"
                />
                <Input
                  type="number"
                  placeholder="Precio"
                  value={size.price}
                  onChange={(e) => updateSize(i, { price: Number(e.target.value) })}
                  className="w-32"
                />
                <Input
                  type="number"
                  placeholder="Stock"
                  value={size.stock}
                  onChange={(e) => updateSize(i, { stock: Number(e.target.value) })}
                  className="w-28"
                />
                <button onClick={() => removeSize(i)} className="text-ink/40 hover:text-red-600">
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
            <button onClick={addSize} className="flex items-center gap-2 text-sm text-gold-dark w-fit">
              <Plus size={14} /> Agregar tamaño
            </button>
          </div>
        </div>

        <div className="flex gap-8">
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={form.isFeatured}
              onChange={(e) => set("isFeatured", e.target.checked)}
            />
            Destacado
          </label>
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={form.isBestSeller}
              onChange={(e) => set("isBestSeller", e.target.checked)}
            />
            Más vendido
          </label>
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => set("isActive", e.target.checked)}
            />
            Activo
          </label>
        </div>

        <Button onClick={handleSubmit} disabled={saving} className="w-fit">
          {saving ? "Guardando..." : isEditing ? "Guardar cambios" : "Crear perfume"}
        </Button>
      </div>
    </AdminLayout>
  );
}
