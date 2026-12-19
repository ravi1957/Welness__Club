"use client";
import Link from "next/link";
import { useState } from "react";
import { FACILITY_OPTIONS } from "@/lib/constants";
import { NOT_CONFIGURED_MSG, isConfigured, supabaseBrowser } from "@/lib/supabase/client";
import { randomSuffix, slugify } from "@/lib/utils";
import { listingSchema } from "@/lib/validators";

const MAX_FILES = 5;
const MAX_MB = 5;

export default function ListingForm({ userId }: { userId: string }) {
  const [v, setV] = useState({ name: "", address: "", city: "", state: "", pincode: "", phone: "", description: "" });
  const [facilities, setFacilities] = useState<string[]>([]);
  const [otherFacilities, setOtherFacilities] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [msg, setMsg] = useState("");

  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setV((s) => ({ ...s, [k]: e.target.value }));

  function pickFiles(list: FileList | null) {
    if (!list) return;
    const arr = Array.from(list);
    const bad = arr.find((f) => !f.type.startsWith("image/") || f.size > MAX_MB * 1024 * 1024);
    if (bad) {
      setErrors((e) => ({ ...e, files: `Photos must be images under ${MAX_MB} MB.` }));
      return;
    }
    if (arr.length > MAX_FILES) {
      setErrors((e) => ({ ...e, files: `You can upload up to ${MAX_FILES} photos.` }));
      return;
    }
    setErrors((e) => {
      const { files: _drop, ...rest } = e;
      return rest;
    });
    setFiles(arr);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");
    const parsed = listingSchema.safeParse(v);
    const errs: Record<string, string> = {};
    if (!parsed.success) for (const i of parsed.error.issues) errs[String(i.path[0])] = i.message;
    if (files.length === 0) errs.files = "Add at least one photo of the gym.";
    setErrors(errs);
    if (Object.keys(errs).length || !parsed.success) return;
    if (!isConfigured) {
      setStatus("err");
      return setMsg(NOT_CONFIGURED_MSG);
    }

    setStatus("loading");
    const sb = supabaseBrowser();
    try {
      const photos: string[] = [];
      for (const f of files) {
        const ext = (f.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
        const path = `${userId}/${Date.now()}-${randomSuffix()}.${ext}`;
        const { error } = await sb.storage.from("media").upload(path, f, { contentType: f.type });
        if (error) throw error;
        photos.push(sb.storage.from("media").getPublicUrl(path).data.publicUrl);
      }

      const extra = otherFacilities.split(",").map((s) => s.trim()).filter(Boolean);
      const d = parsed.data;
      const { error } = await sb.from("gyms").insert({
        slug: `${slugify(`${d.name}-${d.city}`)}-${randomSuffix()}`,
        name: d.name,
        address: d.address,
        city: d.city,
        state: d.state || null,
        pincode: d.pincode || null,
        phone: d.phone,
        description: d.description,
        facilities: [...facilities, ...extra],
        photos,
        status: "pending",
        owner_id: userId,
      });
      if (error) throw error;
      setStatus("ok");
    } catch {
      setStatus("err");
      setMsg("We could not submit your listing. Please check your connection and try again.");
    }
  }

  if (status === "ok") {
    return (
      <div className="card mx-auto max-w-xl p-10 text-center" role="status">
        <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-emerald-500/15 text-2xl text-emerald-400">✓</div>
        <h2 className="font-display text-4xl font-bold uppercase">Listing submitted</h2>
        <p className="mt-3 text-zinc-400">Your gym is now waiting for admin approval. You can track its status in My Listings.</p>
        <Link href="/add-listing/my-listings" className="btn btn-primary mt-6">View my listings</Link>
      </div>
    );
  }

  const Field = ({ k, label, ...rest }: { k: keyof typeof v; label: string } & React.InputHTMLAttributes<HTMLInputElement>) => (
    <div>
      <label className="label" htmlFor={`l-${k}`}>{label}</label>
      <input id={`l-${k}`} className="input" value={v[k]} onChange={set(k)} {...rest} />
      {errors[k] && <p className="mt-1 text-xs text-red-400">{errors[k]}</p>}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="card mx-auto max-w-3xl space-y-5 p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">{Field({ k: "name", label: "Gym name *" })}</div>
        <div className="sm:col-span-2">{Field({ k: "address", label: "Full address *" })}</div>
        {Field({ k: "city", label: "City *" })}
        {Field({ k: "state", label: "State" })}
        {Field({ k: "pincode", label: "PIN code", inputMode: "numeric", maxLength: 6 })}
        {Field({ k: "phone", label: "Contact number *", type: "tel" })}
      </div>

      <div>
        <label className="label" htmlFor="l-desc">Description *</label>
        <textarea id="l-desc" rows={5} className="input" value={v.description} onChange={set("description")} />
        {errors.description && <p className="mt-1 text-xs text-red-400">{errors.description}</p>}
      </div>

      <fieldset>
        <legend className="label">Facilities</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {FACILITY_OPTIONS.map((f) => (
            <label key={f} className="flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm hover:border-brand/60">
              <input
                type="checkbox"
                className="accent-brand"
                checked={facilities.includes(f)}
                onChange={() => setFacilities((s) => (s.includes(f) ? s.filter((x) => x !== f) : [...s, f]))}
              />
              {f}
            </label>
          ))}
        </div>
        <input
          className="input mt-3"
          placeholder="Other facilities (comma separated)"
          value={otherFacilities}
          onChange={(e) => setOtherFacilities(e.target.value)}
          aria-label="Other facilities"
        />
      </fieldset>

      <div>
        <label className="label" htmlFor="l-photos">Gym photographs * (up to {MAX_FILES}, {MAX_MB} MB each)</label>
        <input
          id="l-photos"
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => pickFiles(e.target.files)}
          className="input file:mr-4 file:rounded-full file:border-0 file:bg-brand file:px-4 file:py-1.5 file:text-xs file:font-semibold file:text-white"
        />
        {files.length > 0 && <p className="mt-1 text-xs text-zinc-500">{files.length} photo(s) selected</p>}
        {errors.files && <p className="mt-1 text-xs text-red-400">{errors.files}</p>}
      </div>

      {status === "err" && <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{msg}</p>}

      <button className="btn btn-primary w-full" disabled={status === "loading"}>
        {status === "loading" ? "Uploading and submitting…" : "Submit for approval"}
      </button>
      <p className="text-center text-xs text-zinc-500">New listings are reviewed by our team before they appear on the site.</p>
    </form>
  );
}
