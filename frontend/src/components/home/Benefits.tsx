import { MessageCircle, ShieldCheck, Sparkles, Truck } from "lucide-react";

const benefits = [
  { icon: ShieldCheck, title: "100% Originales", description: "Garantía de autenticidad en cada producto." },
  { icon: Truck, title: "Envíos a todo el país", description: "Recibí tu pedido donde estés." },
  { icon: MessageCircle, title: "Atención personalizada", description: "Compra fácil y directa por WhatsApp." },
  { icon: Sparkles, title: "Selección curada", description: "Diseñador, árabes y nicho en un solo lugar." },
];

export function Benefits() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {benefits.map((b) => (
          <div key={b.title} className="flex flex-col items-center text-center gap-4">
            <b.icon size={32} className="text-gold-dark" />
            <h3 className="font-display text-lg">{b.title}</h3>
            <p className="text-sm text-ink/60">{b.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
