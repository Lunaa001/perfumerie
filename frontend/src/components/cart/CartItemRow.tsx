import { Minus, Plus, Trash2 } from "lucide-react";
import type { CartItem } from "../../types";
import { resolveImageUrl } from "../../utils/resolveImageUrl";
import { formatCurrency } from "../../utils/formatCurrency";
import { useCartStore } from "../../store/cartStore";

export function CartItemRow({ item }: { item: CartItem }) {
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);

  return (
    <div className="flex items-center gap-4 py-6 border-b border-ink/10">
      <img
        src={resolveImageUrl(item.image)}
        alt={item.name}
        className="size-20 object-cover bg-ink/5"
        loading="lazy"
      />
      <div className="flex-1">
        <p className="text-xs uppercase tracking-wider text-ink/50">{item.brand}</p>
        <p className="font-display text-lg">{item.name}</p>
        {item.sizeMl && <p className="text-xs text-ink/50">{item.sizeMl}ml</p>}
        <p className="text-sm text-gold-dark mt-1">{formatCurrency(item.price)}</p>
      </div>

      <div className="flex items-center gap-3 border border-ink/20 px-2 py-1">
        <button
          onClick={() => updateQuantity(item.perfumeId, item.sizeMl, item.quantity - 1)}
          aria-label="Disminuir cantidad"
        >
          <Minus size={14} />
        </button>
        <span className="w-6 text-center text-sm">{item.quantity}</span>
        <button
          onClick={() => updateQuantity(item.perfumeId, item.sizeMl, item.quantity + 1)}
          aria-label="Aumentar cantidad"
        >
          <Plus size={14} />
        </button>
      </div>

      <p className="w-28 text-right font-display">{formatCurrency(item.price * item.quantity)}</p>

      <button
        onClick={() => removeItem(item.perfumeId, item.sizeMl)}
        aria-label="Eliminar producto"
        className="text-ink/40 hover:text-red-600"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
}
