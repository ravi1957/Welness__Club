
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import SignOutButton from "@/components/SignOutButton";
import { isConfigured } from "@/lib/data";
import { supabaseServer } from "@/lib/supabase/server";
import type { Gym } from "@/lib/types";

export const metadata: Metadata = { title: "My Listings" };

const BADGE: Record<string, string> = {
  pending: "bg-amber-500/15 text-amber-300",
  approved: "bg-emerald-500/15 text-emerald-300",
  rejected: "bg-red-500/15 text-red-300",
};

export default async function MyListingsPage() {
  if (!isConfigured) redirect("/add-listing/login");
  const sb = await supabaseServer();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) redirect("/add-listing/login?next=/add-listing/my-listings");

  const { data } = await sb
    .from("gyms")
    .select("*")
    .eq("owner_id", user.id)
    .order("created_at", { ascending: false });
  const gyms = (data as Gym[]) ?? [];

  return (
    <section className="section container-x">
      <div className="mx-auto max-w-4xl">
        <span className="eyebrow">Add listing</span>
        <h1 className="h2">My listings</h1>
        <div className="mt-5 flex gap-3">
          <Link href="/add-listing/places" className="btn btn-primary btn-sm">Add new listing</Link>
          <SignOutButton to="/add-listing/login" />
        </div>

        <div className="mt-10 space-y-4">
          {gyms.length === 0 && (
            <div className="card p-10 text-center text-zinc-400">You have not submitted any listings yet.</div>
          )}
          {gyms.map((g) => (
            <div key={g.id} className="card flex flex-wrap items-center justify-between gap-4 p-5">
              <div>
                <h2 className="font-display text-2xl font-bold uppercase">{g.name}</h2>
                <p className="text-sm text-zinc-400">
                  {[g.address, g.city].filter(Boolean).join(", ")} · Submitted {new Date(g.created_at).toLocaleDateString("en-IN")}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`badge ${BADGE[g.status]}`}>{g.status}</span>
                {g.status === "approved" && (
                  <Link href={`/location/${g.slug}`} className="btn btn-ghost btn-sm">View</Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
