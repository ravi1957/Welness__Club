"use client";
import { Fragment, useCallback, useEffect, useMemo, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
import type { Enquiry } from "@/lib/types";

const STATUS_STYLE: Record<string, string> = {
  new: "bg-brand/20 text-brand",
  contacted: "bg-amber-500/15 text-amber-300",
  closed: "bg-emerald-500/15 text-emerald-300",
};

export default function EnquiriesTable({ type }: { type: "franchise" | "membership" | "contact" }) {
  const [rows, setRows] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [open, setOpen] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabaseBrowser()
      .from("enquiries")
      .select("*")
      .eq("type", type)
      .order("created_at", { ascending: false });
    if (error) setErr(error.message);
    else setRows((data as Enquiry[]) ?? []);
    setLoading(false);
  }, [type]);

  useEffect(() => {
    setErr("");
    load();
  }, [load]);

  const filtered = useMemo(() => {
    const s = q.toLowerCase();
    return rows.filter(
      (r) =>
        (!status || r.status === status) &&
        (!s || [r.full_name, r.email, r.phone, r.city, r.subject, r.message].join(" ").toLowerCase().includes(s))
    );
  }, [rows, q, status]);

  async function setRowStatus(id: string, st: Enquiry["status"]) {
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, status: st } : r)));
    const { error } = await supabaseBrowser().from("enquiries").update({ status: st }).eq("id", id);
    if (error) {
      setErr(error.message);
      load();
    }
  }

  async function remove(id: string) {
    if (!confirm("Delete this enquiry permanently?")) return;
    const { error } = await supabaseBrowser().from("enquiries").delete().eq("id", id);
    if (error) return setErr(error.message);
    setRows((rs) => rs.filter((r) => r.id !== id));
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-3">
        <input className="input max-w-xs" placeholder="Search name, email, phone…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search" />
        <select className="input max-w-[180px]" value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status">
          <option value="">All statuses</option>
          <option value="new">New</option>
          <option value="contacted">Contacted</option>
          <option value="closed">Closed</option>
        </select>
      </div>
      {err && <p role="alert" className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{err}</p>}

      <div className="card overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="border-b border-white/10 text-xs uppercase tracking-wider text-zinc-500">
            <tr>
              <th className="p-4">Date</th><th className="p-4">Name</th><th className="p-4">Contact</th>
              <th className="p-4">{type === "franchise" ? "City / Budget" : "City / Subject"}</th>
              <th className="p-4">Status</th><th className="p-4" />
            </tr>
          </thead>
          <tbody>
            {loading && <tr><td colSpan={6} className="p-8 text-center text-zinc-500">Loading…</td></tr>}
            {!loading && filtered.length === 0 && <tr><td colSpan={6} className="p-8 text-center text-zinc-500">No enquiries found.</td></tr>}
            {filtered.map((r) => (
              <Fragment key={r.id}>
                <tr className="border-b border-white/5">
                  <td className="p-4 whitespace-nowrap text-zinc-400">{new Date(r.created_at).toLocaleDateString("en-IN")}</td>
                  <td className="p-4 font-medium">{r.full_name}</td>
                  <td className="p-4 text-zinc-300">
                    <a className="block hover:text-brand" href={`mailto:${r.email}`}>{r.email}</a>
                    {r.phone && <a className="block text-zinc-400 hover:text-brand" href={`tel:${r.phone}`}>{r.phone}</a>}
                  </td>
                  <td className="p-4 text-zinc-400">{[r.city, type === "franchise" ? r.budget : r.subject].filter(Boolean).join(" · ") || "-"}</td>
                  <td className="p-4">
                    <select
                      className={`badge cursor-pointer border-0 ${STATUS_STYLE[r.status]}`}
                      value={r.status}
                      onChange={(e) => setRowStatus(r.id, e.target.value as Enquiry["status"])}
                      aria-label="Status"
                    >
                      <option value="new">new</option>
                      <option value="contacted">contacted</option>
                      <option value="closed">closed</option>
                    </select>
                  </td>
                  <td className="p-4 whitespace-nowrap text-right">
                    <button className="btn btn-ghost btn-sm mr-2" onClick={() => setOpen(open === r.id ? null : r.id)}>
                      {open === r.id ? "Hide" : "View"}
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => remove(r.id)}>Delete</button>
                  </td>
                </tr>
                {open === r.id && (
                  <tr className="border-b border-white/5 bg-black/20">
                    <td colSpan={6} className="p-5 text-sm">
                      <dl className="grid gap-3 sm:grid-cols-3">
                        {[
                          ["State", r.state],
                          ["Budget", r.budget],
                          ["Preferred location", r.preferred_location],
                          ["Subject", r.subject],
                        ].map(([k, v]) => v && (
                          <div key={k as string}><dt className="text-xs uppercase text-zinc-500">{k}</dt><dd>{v}</dd></div>
                        ))}
                      </dl>
                      {r.message && <p className="mt-4 whitespace-pre-wrap text-zinc-300">{r.message}</p>}
                    </td>
                  </tr>
                )}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
