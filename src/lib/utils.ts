import type { Gym } from "./types";

export function cn(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

export function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70);
}

export function randomSuffix() {
  return Math.random().toString(36).slice(2, 6);
}

/** Free-text query used for Google Maps embeds and directions. */
export function mapsQueryFor(g: Pick<Gym, "name" | "address" | "area" | "city" | "pincode" | "maps_query">) {
  if (g.maps_query) return g.maps_query;
  return [g.name, g.address, g.area, g.city, g.pincode].filter(Boolean).join(", ");
}

export function directionsUrl(q: string) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;
}

export function mapEmbedUrl(q: string) {
  return `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;
}

export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function whatsappHref(number: string, text?: string) {
  const n = number.replace(/\D/g, "");
  return `https://wa.me/${n}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

export function safeNext(next: string | null | undefined, fallback: string) {
  if (next && next.startsWith("/") && !next.startsWith("//")) return next;
  return fallback;
}
