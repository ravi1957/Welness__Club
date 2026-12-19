"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const active = (href: string) =>
    href === "/" ? path === "/" : path === href || path.startsWith(href + "/");

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-all duration-300",
        scrolled
          ? "border-white/10 bg-ink/90 backdrop-blur-xl"
          : "border-transparent bg-ink/60 backdrop-blur-md"
      )}
    >
      <div className="container-x flex h-[72px] items-center justify-between">
        <Link href="/" aria-label={SITE.name} className="shrink-0 rounded-lg bg-white px-2 py-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={SITE.logo} alt={SITE.name} className="h-9 w-auto" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={active(n.href) ? "page" : undefined}
              className={cn(
                "group relative px-3 py-2 text-[13px] font-semibold uppercase tracking-wider transition-colors",
                active(n.href) ? "text-brand" : "text-zinc-300 hover:text-white"
              )}
            >
              {n.label}
              <span
                className={cn(
                  "absolute inset-x-3 -bottom-0.5 h-0.5 origin-left rounded bg-brand transition-transform duration-300",
                  active(n.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                )}
              />
            </Link>
          ))}
          <Link href="/contact" className="btn btn-primary btn-sm ml-3">
            Enquire Now
          </Link>
        </nav>

        <button
          className="grid h-11 w-11 place-items-center rounded-lg border border-white/15 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span className="relative block h-3.5 w-5">
            <span className={cn("absolute left-0 h-0.5 w-5 bg-white transition-all", open ? "top-1.5 rotate-45" : "top-0")} />
            <span className={cn("absolute left-0 top-1.5 h-0.5 w-5 bg-white transition-opacity", open && "opacity-0")} />
            <span className={cn("absolute left-0 h-0.5 w-5 bg-white transition-all", open ? "top-1.5 -rotate-45" : "top-3")} />
          </span>
        </button>
      </div>

      <div
        className={cn(
          "overflow-hidden border-t border-white/10 bg-ink transition-[max-height] duration-300 lg:hidden",
          open ? "max-h-[520px]" : "max-h-0 border-t-0"
        )}
      >
        <nav className="container-x flex flex-col gap-1 py-4" aria-label="Mobile">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={cn(
                "rounded-lg px-3 py-3 text-sm font-semibold uppercase tracking-wider",
                active(n.href) ? "bg-brand/10 text-brand" : "text-zinc-300 hover:bg-white/5"
              )}
            >
              {n.label}
            </Link>
          ))}
          <Link href="/contact" className="btn btn-primary mt-2">
            Enquire Now
          </Link>
        </nav>
      </div>
    </header>
  );
}
