"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
import { randomSuffix, slugify } from "@/lib/utils";

export type Field = {
  name: string;
  label: string;
  type: "text" | "textarea" | "number" | "bool" | "select" | "list" | "image" | "images";
  options?: string[];
  required?: boolean;
  table?: boolean; // show as a column
  help?: string;
};

type Row = Record<string, any>;

type Props = {
  table: string;
  title: string;
  fields: Field[];
  orderBy: string;
  ascending?: boolean;
  slugFrom?: string;
  defaults?: Row;
  newLabel?: string;
};

function toForm(fields: Field[], row?: Row, defaults?: Row) {
  const out: Row = {};
  for (const f of fields) {
    const v = row ? row[f.name] : defaults?.[f.name];
    if (f.type === "list" || f.type === "images") out[f.name] = Array.isArray(v) ? v.join("\n") : "";
    else if (f.type === "bool") out[f.name] = v ?? true;
    else out[f.name] = v ?? "";
  }
  return out;
}

export default function CrudTable({ table, title, fields, orderBy, ascending = true, slugFrom, defaults, newLabel }: Props) {
  const sb = useMemo(() => supabaseBrowser(), []);
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState<Row | "new" | null>(null);
  const [form, setForm] = useState<Row>({});
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await sb.from(table).select("*").order(orderBy, { ascending });
    if (error) setErr(error.message);
    else setRows(data ?? []);
    setLoading(false);
  }, [sb, table, orderBy, ascending]);

  useEffect(() => {
    load();
  }, [load]);

  const cols = fields.filter((f) => f.table);
  const filtered = rows.filter((r) => !q || JSON.stringify(r).toLowerCase().includes(q.toLowerCase()));

  function openEdit(r: Row | "new") {
    setErr("");
    setEditing(r);
    setForm(toForm(fields, r === "new" ? undefined : r, defaults));
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    const payload: Row = {};
    for (const f of fields) {
      const v = form[f.name];
      if (f.required && (v === "" || v == null)) return setErr(`${f.label} is required.`);
      if (f.type === "list" || f.type === "images")
        payload[f.name] = String(v).split("\n").map((s) => s.trim()).filter(Boolean);
      else if (f.type === "number") payload[f.name] = v === "" ? 0 : Number(v);
      else if (f.type === "bool") payload[f.name] = !!v;
      else payload[f.name] = typeof v === "string" && v.trim() === "" && !f.required ? null : typeof v === "string" ? v.trim() : v;
    }
    setSaving(true);
    let error;
    if (editing === "new") {
      if (slugFrom) payload.slug = `${slugify(String(form[slugFrom]))}-${randomSuffix()}`;
      if (table === "gyms") payload.status = payload.status ?? "approved";
      ({ error } = await sb.from(table).insert(payload));
    } else {
      ({ error } = await sb.from(table).update(payload).eq("id", (editing as Row).id));
    }
    setSaving(false);
    if (error) return setErr(error.message);
    setEditing(null);
    load();
  }

  async function remove(r: Row) {
    if (!confirm("Delete this item permanently?")) return;
    const { error } = await sb.from(table).delete().eq("id", r.id);
    if (error) return setErr(error.message);
    setRows((rs) => rs.filter((x) => x.id !== r.id));
  }

  async function upload(f: Field, file: File | undefined) {
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) return setErr("Choose an image under 5 MB.");
    setUploading(true);
    const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
    const path = `site/${Date.now()}-${randomSuffix()}.${ext}`;
    const { error } = await sb.storage.from("media").upload(path, file, { contentType: file.type });
    setUploading(false);
    if (error) return setErr(error.message);
    const url = sb.storage.from("media").getPublicUrl(path).data.publicUrl;
    setForm((s) => ({ ...s, [f.name]: f.type === "images" ? [s[f.name], url].filter(Boolean).join("\n") : url }));
  }

  const cell = (r: Row, f: Field) => {
    const v = r[f.name];
    if (f.type === "bool") return v ? <span className="badge bg-emerald-500/15 text-emerald-300">yes</span> : <span className="badge bg-white/10">no</span>;
    if (f.type === "image") return v ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={v} alt="" className="h-10 w-14 rounded object-cover" /> : "-";
    if (Array.isArray(v)) return v.length;
    if (f.name === "status") return <span className="badge bg-white/10 capitalize">{v}</span>;
    return <span className="line-clamp-2">{String(v ?? "-")}</span>;
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-5xl font-bold uppercase">{title}</h1>
        <button className="btn btn-primary" onClick={() => openEdit("new")}>{newLabel ?? "Add new"}</button>
      </div>
      <input className="input mb-4 max-w-xs" placeholder="Search…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search" />
      {err && !editing && <p role="alert" className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{err}</p>}

      <div className="card overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-white/10 text-xs uppercase tracking-wider text-zinc-500">
            <tr>
              {cols.map((c) => <th key={c.name} className="p-4">{c.label}</th>)}
              <th className="p-4" />
            </tr>
          </thead>
          <tbody>
            {loading && <tr><td colSpan={cols.length + 1} className="p-8 text-center text-zinc-500">Loading…</td></tr>}
            {!loading && filtered.length === 0 && <tr><td colSpan={cols.length + 1} className="p-8 text-center text-zinc-500">Nothing here yet.</td></tr>}
            {filtered.map((r) => (
              <tr key={r.id} className="border-b border-white/5 last:border-0">
                {cols.map((c) => <td key={c.name} className="max-w-[260px] p-4 align-middle text-zinc-300">{cell(r, c)}</td>)}
                <td className="whitespace-nowrap p-4 text-right">
                  <button className="btn btn-ghost btn-sm mr-2" onClick={() => openEdit(r)}>Edit</button>
                  <button className="btn btn-danger btn-sm" onClick={() => remove(r)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editing && (
        <div className="fixed inset-0 z-[60] grid place-items-start overflow-y-auto bg-black/70 p-4 backdrop-blur-sm sm:place-items-center" role="dialog" aria-modal="true">
          <form onSubmit={save} className="card my-8 w-full max-w-2xl space-y-4 p-6 sm:p-8">
            <h2 className="font-display text-3xl font-bold uppercase">{editing === "new" ? "Add" : "Edit"} {title.toLowerCase()}</h2>
            {fields.map((f) => (
              <div key={f.name}>
                {f.type !== "bool" && <label className="label" htmlFor={`f-${f.name}`}>{f.label}{f.required && <span className="text-brand"> *</span>}</label>}
                {f.type === "textarea" || f.type === "list" || f.type === "images" ? (
                  <textarea id={`f-${f.name}`} rows={f.type === "textarea" ? 4 : 3} className="input" value={form[f.name]} onChange={(e) => setForm({ ...form, [f.name]: e.target.value })} />
                ) : f.type === "select" ? (
                  <select id={`f-${f.name}`} className="input" value={form[f.name]} onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}>
                    {f.options!.map((o) => <option key={o}>{o}</option>)}
                  </select>
                ) : f.type === "bool" ? (
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" className="accent-brand" checked={!!form[f.name]} onChange={(e) => setForm({ ...form, [f.name]: e.target.checked })} /> {f.label}
                  </label>
                ) : (
                  <input id={`f-${f.name}`} className="input" type={f.type === "number" ? "number" : "text"} value={form[f.name]} onChange={(e) => setForm({ ...form, [f.name]: e.target.value })} />
                )}
                {(f.type === "image" || f.type === "images") && (
                  <input type="file" accept="image/*" className="mt-2 text-xs text-zinc-400" onChange={(e) => upload(f, e.target.files?.[0])} aria-label={`Upload ${f.label}`} />
                )}
                {f.type === "list" && <p className="mt-1 text-xs text-zinc-500">One item per line.</p>}
                {f.type === "images" && <p className="mt-1 text-xs text-zinc-500">One image URL per line. Uploading adds a new line.</p>}
                {f.help && <p className="mt-1 text-xs text-zinc-500">{f.help}</p>}
              </div>
            ))}
            {uploading && <p className="text-xs text-zinc-400">Uploading…</p>}
            {err && <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{err}</p>}
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" className="btn btn-ghost" onClick={() => setEditing(null)}>Cancel</button>
              <button className="btn btn-primary" disabled={saving || uploading}>{saving ? "Saving…" : "Save"}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
