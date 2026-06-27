import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({ label, className = "", id, ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-sm text-ink/70">
          {label}
        </label>
      )}
      <input
        id={id}
        className={`border border-ink/20 px-4 py-2.5 text-sm focus:outline-none focus:border-gold ${className}`}
        {...props}
      />
    </div>
  );
}
