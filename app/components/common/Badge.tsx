import type { ReactNode } from "react";

type BadgeVariant = "default" | "lime" | "dark" | "purple" | "orange";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const styles: Record<BadgeVariant, string> = {
  default: "border border-gray/40 text-muted bg-transparent",
  lime: "bg-lime text-ink border border-ink",
  dark: "bg-ink text-paper border border-ink",
  purple: "bg-purple/15 text-purple-text border border-purple/40",
  orange: "bg-ink text-orange border border-orange/50",
};

export function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-wider ${styles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}