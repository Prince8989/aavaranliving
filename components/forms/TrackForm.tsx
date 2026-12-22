"use client";

import { useActionState } from "react";
import { trackOrder, type TrackState } from "@/app/actions/track";
import { OrderSteps } from "@/components/design/OrderSteps";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/Field";

export function TrackForm({ defaultNumber }: { defaultNumber?: string }) {
  const [state, action, pending] = useActionState<TrackState, FormData>(trackOrder, {});
  const o = state.order;
  return (
    <>
      <form action={action} className="grid max-w-3xl items-start gap-5 sm:grid-cols-[1fr_1fr_auto]">
        <TextField label="Order number" name="number" required defaultValue={o?.number ?? defaultNumber} placeholder="AAV-000123" />
        <TextField label="Email" name="email" type="email" autoComplete="email" required hint="The one you used to order" />
        <Button type="submit" disabled={pending} className="sm:mt-6">{pending ? "Checking…" : "Track"}</Button>
      </form>
      {state.error && <p role="alert" className="mt-6 text-sm text-red-800">{state.error}</p>}
      {o && (
        <section className="mt-16 border-t hairline pt-12" aria-live="polite">
          <h2 className="font-serif text-4xl">Order {o.number}</h2>
          <p className="mt-3 text-muted">
            {o.status}
            {o.estimate && ` · Delivery expected around ${o.estimate}`}
          </p>
          <ul className="mt-6 space-y-2 text-sm">
            {o.items.map((i, n) => <li key={n}><span className="font-serif text-lg">{i.name}</span> <span className="text-muted">{i.detail}</span></li>)}
          </ul>
          {o.step > 0 && <div className="mt-12"><OrderSteps done={o.step} /></div>}
          {o.shipments.map((s) => (
            <p key={s.trackingNumber} className="mt-10 text-sm">
              {s.carrier}: {s.trackingUrl ? <a href={s.trackingUrl} className="underline underline-offset-4" rel="noopener noreferrer">{s.trackingNumber}</a> : s.trackingNumber}
            </p>
          ))}
        </section>
      )}
    </>
  );
}
