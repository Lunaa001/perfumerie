import { WHATSAPP_NUMBER } from "../config/constants";
import type { CartItem } from "../types";
import { formatCurrency } from "./formatCurrency";

interface CustomerInfo {
  name: string;
  phone: string;
}

export function buildOrderMessage(items: CartItem[], customer: CustomerInfo): string {
  const lines = items.map((item) => {
    const sizeLabel = item.sizeMl ? ` ${item.sizeMl}ml` : "";
    return [
      `🧴 ${item.brand} ${item.name}${sizeLabel}`,
      `Cantidad: ${item.quantity}`,
      `Precio: ${formatCurrency(item.price * item.quantity)}`,
    ].join("\n");
  });

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return [
    "Hola, quiero realizar el siguiente pedido:",
    "",
    lines.join("\n\n"),
    "",
    `Total: ${formatCurrency(total)}`,
    "",
    "Mis datos:",
    "",
    `Nombre: ${customer.name}`,
    `Teléfono: ${customer.phone}`,
    "",
    "Muchas gracias.",
  ].join("\n");
}

export function openWhatsAppOrder(items: CartItem[], customer: CustomerInfo) {
  const message = buildOrderMessage(items, customer);
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}
