import Link from "next/link";
import { supabaseServer } from "@/lib/supabase/server";
import type { Enquiry } from "@/lib/types";

export const metadata = { title: "Dashboard" };
export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const sb = supabaseServer();
  const count = async (table: string, filter?: (q: any) => any) => {
    let q: any = sb.from(table).select("*", { count: "exact", head: true });
    if (filter) q = filter(q);
    const { count: c } = await q;
    return c ?? 0;
  };

  const [fr, me, co, pending, gyms, subs, recent] = await Promise.all([
    count("enquiries", (q) => q.eq("type", "franchise").eq("status", "new")),
    count("enquiries", (q) => q.eq("type", "membership").eq("status", "new")),
    count("enquiries", (q) => q.eq("type", "contact").eq("status", "new")),
    count("gyms", (q) => q.eq("status", "pending")),
    count("gyms", (q) => q.eq("status", "approved")),
    count("newsletter_subscribers"),
    sb.from("enquiries").select("*").order("created_at", { ascending: false }).limit(8),
  ]);

  const cards = [
    { t: "New franchise enquiries", v: fr, href: "/admin/enquiries?type=franchise" },
    { t: "New membership enquiries", v: me, href: "/admin/enquiries?type=membership" },
    { t: "New contact enquiries", v: co, href: "/admin/enquiries?type=contact" },
    { t: "Listings awaiting approval", v: pending, href: "/admin/listings", hot: pending > 0 },
    { t: "Live gym locations", v: gyms, href: "/admin/gyms" },
    { t: "Newsletter subscribers", v: subs, href: "/admin" },
  ];
  const rows = (recent.data as Enquiry[]) ?? [];

  return (
    <div>
      <h1 className="font-display text-5xl font-bold uppercase">Dashboard</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((c) => (
          <Link key={c.t} href={c.href} className={`card p-6 transition hover:border-brand/60 ${c.hot ? "border-amber-500/50" : ""}`}>
            <div className="font-display text-6xl font-extrabold leading-none">{c.v}</div>
            <div className="mt-2 text-sm text-zinc-400">{c.t}</div>
          </Link>
        ))}
      </div>

      <h2 className="mb-4 mt-12 font-display text-3xl font-bold uppercase">Recent enquiries</h2>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead className="border-b border-white/10 text-xs uppercase tracking-wider text-zinc-500">
            <tr>
              <th className="p-4">Date</th><th className="p-4">Type</th><th className="p-4">Name</th><th className="p-4">Contact</th><th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr><td colSpan={5} className="p-8 text-center text-zinc-500">No enquiries yet.</td></tr>
            )}
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-white/5 last:border-0">
                <td className="p-4 text-zinc-400">{new Date(r.created_at).toLocaleDateString("en-IN")}</td>
                <td className="p-4 capitalize">{r.type}</td>
                <td className="p-4">{r.full_name}</td>
                <td className="p-4 text-zinc-400">{r.phone ?? r.email}</td>
                <td className="p-4"><span className="badge bg-white/10 capitalize">{r.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
