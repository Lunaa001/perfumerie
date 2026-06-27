export function Spinner({ className = "" }: { className?: string }) {
  return (
    <div
      className={`size-8 border-2 border-ink/20 border-t-gold rounded-full animate-spin ${className}`}
      role="status"
      aria-label="Cargando"
    />
  );
}
