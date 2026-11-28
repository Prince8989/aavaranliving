import type { ReactNode } from "react";

/** Small uppercase label preceded by a short hairline. */
export function Eyebrow({ children, dark = false, className = "" }: { children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <p className={`label flex items-center gap-4 ${dark ? "text-gold" : "text-walnut"} ${className}`}>
      <span aria-hidden="true" className={`h-px w-8 ${dark ? "bg-gold/60" : "bg-walnut/50"}`} />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  dark = false,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "center" | "left";
  dark?: boolean;
  as?: "h1" | "h2";
}) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl`}>
      {eyebrow && <Eyebrow dark={dark} className={`mb-6 ${center ? "justify-center" : ""}`}>{eyebrow}</Eyebrow>}
      <Tag className={`text-display-sm ${dark ? "text-ivory" : "text-ink"}`}>{title}</Tag>
      {intro && <div className={`mt-7 text-[1.0625rem] leading-[1.8] ${center ? "mx-auto max-w-2xl" : "max-w-xl"} ${dark ? "text-sandstone/85" : "text-muted"}`}>{intro}</div>}
    </div>
  );
}
