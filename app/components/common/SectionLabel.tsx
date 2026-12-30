interface SectionLabelProps {
  index: string;
  label: string;
  dark?: boolean;
}

export function SectionLabel({ index, label, dark = false }: SectionLabelProps) {
  return (
    <div className="inline-flex items-center gap-3 mb-6">
      <span
        className={`font-mono text-xs font-bold px-2 py-0.5 border ${
          dark
            ? "border-lime text-lime"
            : "border-ink bg-lime text-ink"
        }`}
      >
        {index}
      </span>
      <span
        className={`font-mono text-xs uppercase tracking-[0.2em] ${
          dark ? "text-muted-dark" : "text-muted"
        }`}
      >
        {label}
      </span>
    </div>
  );
}