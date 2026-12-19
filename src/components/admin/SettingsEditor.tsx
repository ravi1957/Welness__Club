"use client";
import { useEffect, useMemo, useState } from "react";
import { SETTINGS_FALLBACK } from "@/lib/fallback";
import { supabaseBrowser } from "@/lib/supabase/client";

type F = { name: string; label: string; type?: "text" | "bool"; placeholder?: string };
type Section =
  | { key: string; title: string; help?: string; kind: "object"; fields: F[] }
  | { key: string; title: string; help?: string; kind: "list"; fields: F[]; blank: Record<string, any> };

const SECTIONS: Section[] = [
  {
    key: "stats",
    title: "Homepage statistics",
    help: "Only rows marked Show with a value appear on the site. Leave a value empty until it is verified.",
    kind: "list",
    blank: { label: "", value: "", visible: false },
    fields: [
      { name: "label", label: "Label" },
      { name: "value", label: "Value", placeholder: "e.g. 170+" },
      { name: "visible", label: "Show", type: "bool" },
    ],
  },
  {
    key: "franchise",
    title: "Franchise investment details",
    help: "Leave a field empty to show 'Shared in consultation'. Only tick the zero-royalty box once it is officially confirmed.",
    kind: "object",
    fields: [
      { name: "brand_fee", label: "Brand fees" },
      { name: "investment", label: "Estimated investment" },
      { name: "duration", label: "Franchise duration" },
      { name: "returns", label: "Expected returns" },
      { name: "royalty", label: "Royalty structure" },
      { name: "zero_royalty_verified", label: "Zero royalty fee is officially verified (adds it to the franchise benefits list)", type: "bool" },
    ],
  },
  {
    key: "contact",
    title: "Contact & social links",
    kind: "object",
    fields: [
      { name: "phone", label: "Phone" },
      { name: "whatsapp", label: "WhatsApp number (digits with country code)" },
      { name: "email", label: "Email" },
      { name: "address", label: "Head office address" },
      { name: "instagram", label: "Instagram URL" },
      { name: "facebook", label: "Facebook URL" },
    ],
  },
  {
    key: "videos",
    title: "Video gallery",
    help: "YouTube video ID is the part after v= in the video link.",
    kind: "list",
    blank: { title: "", youtubeId: "" },
    fields: [
      { name: "title", label: "Title" },
      { name: "youtubeId", label: "YouTube video ID" },
    ],
  },
];

export default function SettingsEditor() {
  const sb = useMemo(() => supabaseBrowser(), []);
  const [data, setData] = useState<Record<string, any>>({ ...SETTINGS_FALLBACK });
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState<Record<string, { ok: boolean; text: string }>>({});
  const [saving, setSaving] = useState<string | null>(null);

  useEffect(() => {
    sb.from("site_settings")
      .select("key,value")
      .then(({ data: rows }) => {
        if (rows) setData((d) => ({ ...d, ...Object.fromEntries(rows.map((r) => [r.key, r.value])) }));
        setLoading(false);
      });
  }, [sb]);

  async function save(key: string) {
    setSaving(key);
    const { error } = await sb.from("site_settings").upsert({ key, value: data[key] });
    setSaving(null);
    setMsg((m) => ({ ...m, [key]: error ? { ok: false, text: error.message } : { ok: true, text: "Saved. Changes are live." } }));
  }

  if (loading) return <p className="text-zinc-500">Loading…</p>;

  return (
    <div className="space-y-8">
      {SECTIONS.map((s) => (
        <section key={s.key} className="card p-6">
          <h2 className="font-display text-3xl font-bold uppercase">{s.title}</h2>
          {s.help && <p className="mt-1 text-sm text-zinc-500">{s.help}</p>}

          <div className="mt-5 space-y-4">
            {s.kind === "object" ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {s.fields.map((f) =>
                  f.type === "bool" ? (
                    <label key={f.name} className="flex items-center gap-2 text-sm sm:col-span-2">
                      <input type="checkbox" className="accent-brand" checked={!!data[s.key][f.name]} onChange={(e) => setData({ ...data, [s.key]: { ...data[s.key], [f.name]: e.target.checked } })} />
                      {f.label}
                    </label>
                  ) : (
                    <div key={f.name}>
                      <label className="label">{f.label}</label>
                      <input className="input" value={data[s.key][f.name] ?? ""} onChange={(e) => setData({ ...data, [s.key]: { ...data[s.key], [f.name]: e.target.value } })} />
                    </div>
                  )
                )}
              </div>
            ) : (
              <>
                {(data[s.key] as any[]).map((row, i) => (
                  <div key={i} className="flex flex-wrap items-end gap-3 rounded-xl border border-white/10 p-3">
                    {s.fields.map((f) =>
                      f.type === "bool" ? (
                        <label key={f.name} className="flex items-center gap-2 pb-3 text-sm">
                          <input type="checkbox" className="accent-brand" checked={!!row[f.name]} onChange={(e) => setData({ ...data, [s.key]: data[s.key].map((r: any, j: number) => (j === i ? { ...r, [f.name]: e.target.checked } : r)) })} />
                          {f.label}
                        </label>
                      ) : (
                        <div key={f.name} className="min-w-[140px] flex-1">
                          <label className="label">{f.label}</label>
                          <input className="input" placeholder={f.placeholder} value={row[f.name] ?? ""} onChange={(e) => setData({ ...data, [s.key]: data[s.key].map((r: any, j: number) => (j === i ? { ...r, [f.name]: e.target.value } : r)) })} />
                        </div>
                      )
                    )}
                    <button className="btn btn-danger btn-sm mb-1" onClick={() => setData({ ...data, [s.key]: data[s.key].filter((_: any, j: number) => j !== i) })}>Remove</button>
                  </div>
                ))}
                <button className="btn btn-ghost btn-sm" onClick={() => setData({ ...data, [s.key]: [...data[s.key], { ...s.blank }] })}>+ Add row</button>
              </>
            )}
          </div>

          <div className="mt-6 flex items-center gap-4">
            <button className="btn btn-primary" disabled={saving === s.key} onClick={() => save(s.key)}>
              {saving === s.key ? "Saving…" : "Save"}
            </button>
            {msg[s.key] && <span role="status" className={`text-sm ${msg[s.key].ok ? "text-emerald-400" : "text-red-400"}`}>{msg[s.key].text}</span>}
          </div>
        </section>
      ))}
    </div>
  );
}
