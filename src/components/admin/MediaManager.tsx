"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
import { randomSuffix } from "@/lib/utils";

type Item = { name: string; url: string };

export default function MediaManager() {
  const sb = useMemo(() => supabaseBrowser(), []);
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [err, setErr] = useState("");
  const [copied, setCopied] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await sb.storage.from("media").list("site", { limit: 200, sortBy: { column: "created_at", order: "desc" } });
    if (error) setErr(error.message);
    else
      setItems(
        (data ?? [])
          .filter((f) => f.name !== ".emptyFolderPlaceholder")
          .map((f) => ({ name: f.name, url: sb.storage.from("media").getPublicUrl(`site/${f.name}`).data.publicUrl }))
      );
    setLoading(false);
  }, [sb]);

  useEffect(() => {
    load();
  }, [load]);

  async function upload(files: FileList | null) {
    if (!files?.length) return;
    setErr("");
    setUploading(true);
    for (const file of Array.from(files)) {
      if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) {
        setErr(`${file.name}: choose images under 5 MB.`);
        continue;
      }
      const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
      const { error } = await sb.storage.from("media").upload(`site/${Date.now()}-${randomSuffix()}.${ext}`, file, { contentType: file.type });
      if (error) setErr(error.message);
    }
    setUploading(false);
    load();
  }

  async function remove(name: string) {
    if (!confirm("Delete this image? Pages using it will show a broken image.")) return;
    const { error } = await sb.storage.from("media").remove([`site/${name}`]);
    if (error) return setErr(error.message);
    setItems((i) => i.filter((x) => x.name !== name));
  }

  return (
    <div>
      <div className="card mb-6 p-6">
        <label className="label" htmlFor="m-up">Upload images</label>
        <input id="m-up" type="file" accept="image/*" multiple onChange={(e) => upload(e.target.files)} className="input file:mr-4 file:rounded-full file:border-0 file:bg-brand file:px-4 file:py-1.5 file:text-xs file:font-semibold file:text-white" />
        {uploading && <p className="mt-2 text-sm text-zinc-400">Uploading…</p>}
        <p className="mt-2 text-xs text-zinc-500">Copy an image URL and paste it into a program, gym or other content field.</p>
      </div>
      {err && <p role="alert" className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{err}</p>}
      {loading && <p className="text-zinc-500">Loading…</p>}
      {!loading && items.length === 0 && <div className="card p-10 text-center text-zinc-500">No images uploaded yet.</div>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((i) => (
          <div key={i.name} className="card overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={i.url} alt="" className="aspect-video w-full object-cover" />
            <div className="flex gap-2 p-3">
              <button
                className="btn btn-ghost btn-sm flex-1"
                onClick={async () => {
                  await navigator.clipboard.writeText(i.url);
                  setCopied(i.name);
                  setTimeout(() => setCopied(""), 1500);
                }}
              >
                {copied === i.name ? "Copied!" : "Copy URL"}
              </button>
              <button className="btn btn-danger btn-sm" onClick={() => remove(i.name)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
