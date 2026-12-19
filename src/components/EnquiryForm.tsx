"use client";
import { useState } from "react";
import { BUDGETS } from "@/lib/constants";
import { NOT_CONFIGURED_MSG, isConfigured, supabaseBrowser } from "@/lib/supabase/client";
import type { EnquiryType } from "@/lib/types";
import { enquirySchema } from "@/lib/validators";

type Props = {
  kind: EnquiryType;
  gymId?: string;
  defaultSubject?: string;
  defaultLocation?: string;
  submitLabel?: string;
  id?: string;
};

type Errors = Partial<Record<string, string>>;

export default function EnquiryForm({ kind, gymId, defaultSubject = "", defaultLocation = "", submitLabel, id }: Props) {
  const [values, setValues] = useState<Record<string, string>>({
    full_name: "",
    email: "",
    phone: "",
    city: "",
    state: "",
    budget: "",
    preferred_location: defaultLocation,
    subject: defaultSubject,
    message: "",
    website: "", // honeypot
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [serverMsg, setServerMsg] = useState("");

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));

  const showCity = kind !== "contact";
  const showFranchiseOnly = kind === "franchise";
  const showLocation = kind !== "contact";
  const showSubject = kind !== "membership";

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setServerMsg("");
    if (values.website) return; // bot

    const parsed = enquirySchema.safeParse(values);
    const errs: Errors = {};
    if (!parsed.success) {
      for (const i of parsed.error.issues) errs[String(i.path[0])] = i.message;
    }
    if (kind === "contact" && (values.message || "").trim().length < 10) {
      errs.message = "Please write at least 10 characters";
    }
    if (kind === "franchise" && !values.city.trim()) errs.city = "Please enter your city";
    setErrors(errs);
    if (Object.keys(errs).length || !parsed.success) return;

    if (!isConfigured) {
      setStatus("err");
      return setServerMsg(NOT_CONFIGURED_MSG);
    }

    setStatus("loading");
    const clean = (s?: string) => (s && s.trim() ? s.trim() : null);
    const d = parsed.data;
    const { error } = await supabaseBrowser()
      .from("enquiries")
      .insert({
        type: kind,
        full_name: d.full_name,
        email: d.email,
        phone: d.phone,
        city: clean(d.city),
        state: clean(d.state),
        budget: clean(d.budget),
        preferred_location: clean(d.preferred_location),
        subject: clean(d.subject),
        message: clean(d.message),
        gym_id: gymId ?? null,
      });
    if (error) {
      setStatus("err");
      return setServerMsg("Something went wrong while sending your enquiry. Please try again or call us.");
    }
    setStatus("ok");
  }

  if (status === "ok") {
    return (
      <div id={id} className="card p-8 text-center" role="status">
        <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-emerald-500/15 text-2xl text-emerald-400">✓</div>
        <h3 className="font-display text-3xl font-bold uppercase">Thank you!</h3>
        <p className="mt-2 text-sm text-zinc-400">Your enquiry has been received. Our team will get back to you shortly.</p>
        <button className="btn btn-ghost btn-sm mt-6" onClick={() => setStatus("idle")}>
          Send another enquiry
        </button>
      </div>
    );
  }

  const field = (k: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, required = false) => (
    <div>
      <label className="label" htmlFor={`${kind}-${k}`}>
        {label}
        {required && <span className="text-brand"> *</span>}
      </label>
      <input
        id={`${kind}-${k}`}
        className="input"
        value={values[k]}
        onChange={set(k)}
        aria-invalid={!!errors[k]}
        {...props}
      />
      {errors[k] && <p className="mt-1 text-xs text-red-400">{errors[k]}</p>}
    </div>
  );

  return (
    <form id={id} onSubmit={submit} noValidate className="card grid gap-4 p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        {field("full_name", "Full name", { autoComplete: "name", placeholder: "Your full name" }, true)}
        {field("email", "Email", { type: "email", autoComplete: "email", placeholder: "you@example.com" }, true)}
        {field("phone", "Mobile number", { type: "tel", autoComplete: "tel", placeholder: "+91 98765 43210" }, true)}
        {showCity && field("city", "City", { autoComplete: "address-level2" }, kind === "franchise")}
        {showFranchiseOnly && field("state", "State", { autoComplete: "address-level1" })}
        {showFranchiseOnly && (
          <div>
            <label className="label" htmlFor="franchise-budget">Investment budget</label>
            <select id="franchise-budget" className="input" value={values.budget} onChange={set("budget")}>
              <option value="">Select a range</option>
              {BUDGETS.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </div>
        )}
        {showLocation && field("preferred_location", kind === "franchise" ? "Preferred location" : "Preferred gym / area")}
        {showSubject && field("subject", "Subject")}
      </div>

      <div>
        <label className="label" htmlFor={`${kind}-message`}>
          Message{kind === "contact" && <span className="text-brand"> *</span>}
        </label>
        <textarea
          id={`${kind}-message`}
          rows={4}
          className="input"
          value={values.message}
          onChange={set("message")}
          placeholder="How can we help?"
          aria-invalid={!!errors.message}
        />
        {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
      </div>

      {/* honeypot: hidden from people */}
      <div className="absolute -left-[9999px]" aria-hidden>
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={values.website} onChange={set("website")} />
        </label>
      </div>

      {status === "err" && (
        <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {serverMsg}
        </p>
      )}

      <button className="btn btn-primary" disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : submitLabel ?? "Send Enquiry"}
      </button>
    </form>
  );
}
