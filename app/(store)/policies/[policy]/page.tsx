import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SimpleMarkdown } from "@/components/ui/SimpleMarkdown";
import { db } from "@/lib/db";
import { DEFAULT_POLICIES, POLICY_TITLES as POLICIES, type PolicyKey as Key } from "@/lib/policies";

export async function generateMetadata({ params }: { params: Promise<{ policy: string }> }): Promise<Metadata> {
  const { policy } = await params;
  const title = POLICIES[policy as Key];
  return title ? { title, alternates: { canonical: `/policies/${policy}` } } : {};
}

export default async function PolicyPage({ params }: { params: Promise<{ policy: string }> }) {
  const { policy } = await params;
  const title = POLICIES[policy as Key];
  if (!title) notFound();
  // Policy text is business/legal content managed in /admin/content (key "policy-<name>"); defaults live in lib/policies.ts.
  const block = await db.contentBlock.findUnique({ where: { key: `policy-${policy}` } }).catch(() => null);
  const body = (block?.value as { body?: string } | null)?.body || DEFAULT_POLICIES[policy as Key];

  return (
    <div className="container-site max-w-3xl py-20 lg:py-28">
      <h1 className="font-serif text-5xl">{title}</h1>
      <div className="mt-12">
        <SimpleMarkdown source={body} />
      </div>
    </div>
  );
}
