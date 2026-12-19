"use client";
import { useCallback, useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
import type { Gym } from "@/lib/types";

export default function ModerationTable() {
  const [rows, setRows] = useState<Gym[]>([]);
  const [tab, setTab] = useState<"pending" | "approved" | "rejected">("pending");
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabaseBrowser()
      .from("gyms")
      .select("*")
      .eq("status", tab)
      .not("owner_id", "is", null)
      .order("created_at", { ascending: false });
    if (error) setErr(error.message);
    else setRows((data as Gym[]) ?? []);
    setLoading(false);
  }, [tab]);

  useEffect(() => {
    setErr("");
    load();
  }, [load]);

  async function decide(id: string, status: "approved" | "rejected") {
    const { error } = await supabaseBrowser().from("gyms").update({ status }).eq("id", id);
    if (error) return setErr(error.message);
    setRows((r) => r.filter((x) => x.id !== id));
  }

  return (
    <div>
      <div className="mb-6 flex gap-2">
        {(["pending", "approved", "rejected"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-full border px-5 py-2 text-sm font-semibold capitalize transition ${tab === t ? "border-brand bg-brand text-white" : "border-white/15 text-zinc-300 hover:border-brand"}`}
          >
            {t}
          </button>
        ))}
      </div>
      {err && <p role="alert" className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{err}</p>}
      {loading && <p className="text-zinc-500">Loading…</p>}
      {!loading && rows.length === 0 && <div className="card p-10 text-center text-zinc-500">No {tab} user listings.</div>}
      <div className="space-y-4">
        {rows.map((g) => (
          <div key={g.id} className="card p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <h2 className="font-display text-2xl font-bold uppercase">{g.name}</h2>
                <p className="text-sm text-zinc-400">{[g.address, g.city, g.state, g.pincode].filter(Boolean).join(", ")}</p>
                <p className="text-sm text-zinc-400">{g.phone}</p>
                {g.description && <p className="mt-3 text-sm text-zinc-300">{g.description}</p>}
                {g.facilities.length > 0 && <p className="mt-2 text-xs text-zinc-500">Facilities: {g.facilities.join(", ")}</p>}
                {g.photos.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {g.photos.map((p) => (
                      <a key={p} href={p} target="_blank" rel="noopener noreferrer">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p} alt="" className="h-20 w-28 rounded-lg object-cover" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex gap-2">
                {tab !== "approved" && <button className="btn btn-primary btn-sm" onClick={() => decide(g.id, "approved")}>Approve</button>}
                {tab !== "rejected" && <button className="btn btn-danger btn-sm" onClick={() => decide(g.id, "rejected")}>Reject</button>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
