import type { Perfume } from "../types";

export interface DerivedBadge {
  label: string;
  tone: "gold" | "dark" | "outline";
}

const TYPE_LABELS: Record<Perfume["type"], string> = {
  ARABE: "Árabe",
  DISENADOR: "Diseñador",
  NICHO: "Nicho",
};

export function getBadges(perfume: Perfume): DerivedBadge[] {
  const badges: DerivedBadge[] = [];
  const isNew = Date.now() - new Date(perfume.createdAt).getTime() < 30 * 24 * 60 * 60 * 1000;

  if (isNew) badges.push({ label: "Nuevo", tone: "gold" });
  if (perfume.salePrice) badges.push({ label: "Oferta", tone: "dark" });
  if (perfume.isBestSeller) badges.push({ label: "Más vendido", tone: "dark" });
  if (perfume.stock <= 0) badges.push({ label: "Agotado", tone: "outline" });
  badges.push({ label: TYPE_LABELS[perfume.type], tone: "outline" });

  return badges;
}
