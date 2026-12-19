"use client";
import { useState } from "react";
import type { Faq } from "@/lib/types";
import { cn } from "@/lib/utils";

const CATS: Faq["category"][] = ["Financial", "Operational", "Marketing"];

export default function FaqTabs({ faqs }: { faqs: Faq[] }) {
  const available = CATS.filter((c) => faqs.some((f) => f.category === c));
  const [cat, setCat] = useState<Faq["category"]>(available[0] ?? "Financial");
  if (!available.length) return null;
  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2" role="tablist">
        {available.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={cat === c}
            onClick={() => setCat(c)}
            className={cn(
              "rounded-full border px-5 py-2 text-sm font-semibold transition",
              cat === c ? "border-brand bg-brand text-white" : "border-white/15 text-zinc-300 hover:border-brand"
            )}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="space-y-3">
        {faqs
          .filter((f) => f.category === cat)
          .map((f) => (
            <details key={f.id} className="card group px-6 py-5 open:border-brand/50">
              <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold">
                {f.question}
                <span className="chev text-2xl leading-none text-brand transition-transform">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{f.answer}</p>
            </details>
          ))}
      </div>
    </div>
  );
}
