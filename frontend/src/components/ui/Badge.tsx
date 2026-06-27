type BadgeTone = "gold" | "dark" | "outline";

interface BadgeProps {
  children: string;
  tone?: BadgeTone;
}

const tones: Record<BadgeTone, string> = {
  gold: "bg-gold text-ink",
  dark: "bg-ink text-white",
  outline: "border border-ink/30 text-ink",
};

export function Badge({ children, tone = "dark" }: BadgeProps) {
  return (
    <span className={`inline-block px-2.5 py-1 text-[11px] uppercase tracking-wider ${tones[tone]}`}>
      {children}
    </span>
  );
}
