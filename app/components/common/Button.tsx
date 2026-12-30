import { Link } from "react-router";
import type { ReactNode, ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "dark" | "ghost";

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
}

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: never;
    href?: never;
  };

type LinkProps = BaseProps & {
  to: string;
  href?: never;
};

type AnchorProps = BaseProps & {
  href: string;
  to?: never;
  target?: string;
  rel?: string;
};

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-lime text-ink border-2 border-ink hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#111111]",
  secondary:
    "bg-transparent text-ink border-2 border-ink hover:bg-ink hover:text-paper",
  dark: "bg-ink text-paper border-2 border-ink hover:bg-lime hover:text-ink",
  ghost: "bg-transparent text-ink hover:text-purple-text underline-offset-4 hover:underline",
};

export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps | LinkProps | AnchorProps) {
  const baseClass =
    "inline-flex items-center justify-center gap-2 px-6 py-3 font-mono text-sm font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";
  const combined = `${baseClass} ${variantStyles[variant]} ${className}`;

  if ("to" in props && props.to) {
    return (
      <Link to={props.to} className={combined}>
        {children}
      </Link>
    );
  }

  if ("href" in props && props.href) {
    return (
      <a
        href={props.href}
        target={props.target}
        rel={props.rel}
        className={combined}
      >
        {children}
      </a>
    );
  }

  return (
    <button className={combined} {...props}>
      {children}
    </button>
  );
}