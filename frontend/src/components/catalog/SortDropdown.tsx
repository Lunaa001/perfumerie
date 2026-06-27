const options = [
  { value: "newest", label: "Más recientes" },
  { value: "price_asc", label: "Menor precio" },
  { value: "price_desc", label: "Mayor precio" },
  { value: "bestseller", label: "Más vendidos" },
  { value: "az", label: "A-Z" },
];

export function SortDropdown({
  value,
  onChange,
}: {
  value?: string;
  onChange: (value: string) => void;
}) {
  return (
    <select
      value={value ?? "newest"}
      onChange={(e) => onChange(e.target.value)}
      className="border border-ink/20 px-3 py-2 text-sm"
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  );
}
