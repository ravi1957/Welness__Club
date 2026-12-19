"use client";
import { useState } from "react";
import { NOT_CONFIGURED_MSG, isConfigured, supabaseBrowser } from "@/lib/supabase/client";
import { emailSchema } from "@/lib/validators";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = emailSchema.safeParse(email);
    if (!parsed.success) {
      setState("err");
      return setMsg(parsed.error.issues[0].message);
    }
    if (!isConfigured) {
      setState("err");
      return setMsg(NOT_CONFIGURED_MSG);
    }
    setState("loading");
    const { error } = await supabaseBrowser()
      .from("newsletter_subscribers")
      .insert({ email: parsed.data });
    if (error && error.code !== "23505") {
      setState("err");
      return setMsg("Could not subscribe right now. Please try again.");
    }
    setState("ok");
    setMsg("Thanks for subscribing!");
    setEmail("");
  }

  return (
    <form onSubmit={submit} noValidate>
      <div className="flex gap-2">
        <input
          type="email"
          className="input"
          placeholder="Your email"
          aria-label="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button className="btn btn-primary shrink-0" disabled={state === "loading"}>
          {state === "loading" ? "…" : "Join"}
        </button>
      </div>
      {state !== "idle" && state !== "loading" && (
        <p role="status" className={`mt-2 text-xs ${state === "ok" ? "text-emerald-400" : "text-red-400"}`}>
          {msg}
        </p>
      )}
    </form>
  );
}
