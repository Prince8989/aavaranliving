import type { Metadata } from "next";
import { TrackForm } from "@/components/forms/TrackForm";

export const metadata: Metadata = { title: "Track Your Order", robots: { index: false, follow: true } };

export default async function TrackPage({ searchParams }: { searchParams: Promise<{ order?: string }> }) {
  const { order } = await searchParams;
  return (
    <div className="container-site py-20 lg:py-28">
      <h1 className="text-display-sm">Track your order</h1>
      <p className="mb-12 mt-5 max-w-xl leading-relaxed text-muted">Enter your order number and email to see how your carpet is coming along.</p>
      <TrackForm defaultNumber={order} />
    </div>
  );
}
