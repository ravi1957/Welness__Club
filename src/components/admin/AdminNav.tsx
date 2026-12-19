"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/enquiries?type=franchise", label: "Franchise enquiries" },
  { href: "/admin/enquiries?type=membership", label: "Membership enquiries" },
  { href: "/admin/enquiries?type=contact", label: "Contact enquiries" },
  { href: "/admin/listings", label: "Listing approvals" },
  { href: "/admin/gyms", label: "Gym locations" },
  { href: "/admin/programs", label: "Training programs" },
  { href: "/admin/testimonials", label: "Testimonials" },
  { href: "/admin/faqs", label: "FAQs" },
  { href: "/admin/settings", label: "Site content & figures" },
  { href: "/admin/media", label: "Images" },
];

function Inner() {
  const path = usePathname();
  const sp = useSearchParams();
  const type = sp.get("type");
  return (
    <nav className="flex gap-1 overflow-x-auto lg:flex-col" aria-label="Admin">
      {LINKS.map((l) => {
        const [p, q] = l.href.split("?");
        const active = q ? path === p && q === `type=${type}` : path === p;
        return (
          <Link
            key={l.href}
            href={l.href}
            className={cn(
              "whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-medium transition",
              active ? "bg-brand text-white" : "text-zinc-400 hover:bg-white/5 hover:text-white"
            )}
          >
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}

export default function AdminNav() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}
