import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "outline" | "light" | "ghost" | "outline-light";

const base =
  "inline-flex min-h-[3.25rem] items-center justify-center gap-3 px-9 py-4 text-[0.7rem] font-medium uppercase tracking-[0.22em] transition-[background-color,color,border-color] duration-500 ease-luxe disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-obsidian text-ivory hover:bg-walnut",
  outline: "border border-obsidian/80 text-obsidian hover:bg-obsidian hover:text-ivory",
  light: "bg-ivory text-obsidian hover:bg-sandstone",
  "outline-light": "border border-ivory/60 text-ivory hover:bg-ivory hover:text-obsidian",
  ghost: "link-draw text-obsidian",
};

// Text-style links share the typography but none of the box padding.
const ghostBase =
  "inline-flex items-center gap-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.22em] transition-colors duration-500 ease-luxe disabled:cursor-not-allowed disabled:opacity-50";

export function buttonClass(variant: Variant = "primary", extra = "") {
  return `${variant === "ghost" ? ghostBase : base} ${variants[variant]} ${extra}`;
}

export function Button({ variant = "primary", className = "", ...props }: ComponentProps<"button"> & { variant?: Variant }) {
  return <button className={buttonClass(variant, className)} {...props} />;
}

export function ButtonLink({
  href,
  variant = "primary",
  className = "",
  children,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={buttonClass(variant, className)}>
      {children}
    </Link>
  );
}
