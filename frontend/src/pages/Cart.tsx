import { useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useCartStore } from "../store/cartStore";
import { CartItemRow } from "../components/cart/CartItemRow";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { formatCurrency } from "../utils/formatCurrency";
import { openWhatsAppOrder } from "../utils/whatsapp";

export default function Cart() {
  const items = useCartStore((s) => s.items);
  const total = useCartStore((s) => s.total());
  const clear = useCartStore((s) => s.clear);

  const [showCheckout, setShowCheckout] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  function handleConfirm() {
    if (!name.trim() || !phone.trim()) return;
    openWhatsAppOrder(items, { name, phone });
    clear();
    setShowCheckout(false);
  }

  return (
    <>
      <Helmet>
        <title>Carrito | Perfumerie</title>
      </Helmet>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl mb-10">Carrito</h1>

        {items.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-ink/50 mb-6">Tu carrito está vacío.</p>
            <Link to="/catalogo">
              <Button>Ver catálogo</Button>
            </Link>
          </div>
        ) : (
          <>
            <div>
              {items.map((item) => (
                <CartItemRow key={`${item.perfumeId}-${item.sizeMl ?? "default"}`} item={item} />
              ))}
            </div>

            <div className="flex items-center justify-between mt-8 mb-10">
              <span className="text-lg">Total</span>
              <span className="font-display text-2xl">{formatCurrency(total)}</span>
            </div>

            {!showCheckout ? (
              <Button onClick={() => setShowCheckout(true)} className="w-full">
                Finalizar compra
              </Button>
            ) : (
              <div className="flex flex-col gap-4 border border-ink/10 p-6">
                <p className="text-sm text-ink/60">
                  Ingresá tus datos para enviar el pedido por WhatsApp.
                </p>
                <Input
                  label="Nombre"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Tu nombre"
                />
                <Input
                  label="Teléfono"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Tu teléfono"
                />
                <Button onClick={handleConfirm} disabled={!name.trim() || !phone.trim()}>
                  Enviar pedido por WhatsApp
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
