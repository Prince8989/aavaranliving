import { ORDER_STEPS } from "@/lib/lead-time";

/** The four stages from payment to delivery. Pass `done` to show live progress for an order. */
export function OrderSteps({ done, dark = false }: { done?: number; dark?: boolean }) {
  return (
    <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
      {ORDER_STEPS.map((s, i) => {
        const reached = done === undefined || i < done;
        return (
          <li key={s.title} aria-current={done !== undefined && i === done - 1 ? "step" : undefined} className={`border-t-2 pt-5 ${reached ? (dark ? "border-gold" : "border-walnut") : "border-ink/15"}`}>
            <h3 className={`font-serif text-2xl ${reached ? "" : "text-muted"}`}>{s.title}</h3>
            {done !== undefined && <span className="sr-only">{reached ? "Reached" : "Not reached yet"}</span>}
            <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-sandstone/80" : "text-muted"}`}>{s.text}</p>
          </li>
        );
      })}
    </ol>
  );
}
