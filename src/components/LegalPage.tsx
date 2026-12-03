import Link from "next/link";
import type { ReactNode } from "react";

export default function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <Link href="/" className="text-sm font-semibold text-brand hover:underline">← Back to Osmida</Link>
      <h1 className="mt-6 text-4xl font-extrabold text-brand-dark">{title}</h1>
      <p className="mt-2 text-sm text-ink/70">Last updated: {updated}</p>
      <div className="mt-8 space-y-6 leading-relaxed text-ink/80 [&_a]:text-brand [&_a]:underline [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-brand-dark [&_ul]:list-disc [&_ul]:pl-6">{children}</div>
    </main>
  );
}
