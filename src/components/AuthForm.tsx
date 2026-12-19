"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { NOT_CONFIGURED_MSG, isConfigured, supabaseBrowser } from "@/lib/supabase/client";
import { emailSchema } from "@/lib/validators";

type Props = { mode: "login" | "register"; next: string; admin?: boolean };

export default function AuthForm({ mode, next, admin }: Props) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    setInfo("");
    const em = emailSchema.safeParse(email);
    if (!em.success) return setErr(em.error.issues[0].message);
    if (password.length < 8) return setErr("Password must be at least 8 characters.");
    if (mode === "register" && name.trim().length < 2) return setErr("Please enter your name.");
    if (!isConfigured) return setErr(NOT_CONFIGURED_MSG);

    setLoading(true);
    const sb = supabaseBrowser();

    if (mode === "register") {
      const { data, error } = await sb.auth.signUp({
        email: em.data,
        password,
        options: { data: { full_name: name.trim() } },
      });
      setLoading(false);
      if (error) return setErr(error.message);
      if (data.session) {
        router.push(next);
        router.refresh();
      } else {
        setInfo("Account created. Check your email to confirm your address, then log in.");
      }
      return;
    }

    const { data, error } = await sb.auth.signInWithPassword({ email: em.data, password });
    if (error || !data.user) {
      setLoading(false);
      return setErr("Incorrect email or password.");
    }
    if (admin) {
      const { data: prof } = await sb.from("profiles").select("is_admin").eq("id", data.user.id).single();
      if (!prof?.is_admin) {
        await sb.auth.signOut();
        setLoading(false);
        return setErr("This account does not have admin access.");
      }
    }
    router.push(next);
    router.refresh();
  }

  return (
    <form onSubmit={submit} noValidate className="card mx-auto w-full max-w-md space-y-4 p-8">
      <h1 className="font-display text-4xl font-bold uppercase">
        {admin ? "Admin login" : mode === "login" ? "Log in" : "Create account"}
      </h1>
      {mode === "register" && (
        <div>
          <label className="label" htmlFor="a-name">Full name</label>
          <input id="a-name" className="input" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
      )}
      <div>
        <label className="label" htmlFor="a-email">Email</label>
        <input id="a-email" type="email" className="input" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div>
        <label className="label" htmlFor="a-pass">Password</label>
        <input
          id="a-pass"
          type="password"
          className="input"
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      {err && <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{err}</p>}
      {info && <p role="status" className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">{info}</p>}
      <button className="btn btn-primary w-full" disabled={loading}>
        {loading ? "Please wait…" : mode === "login" ? "Log in" : "Create account"}
      </button>
      {!admin && (
        <p className="text-center text-sm text-zinc-400">
          {mode === "login" ? (
            <>
              New here?{" "}
              <Link className="text-brand hover:underline" href={`/add-listing/register?next=${encodeURIComponent(next)}`}>
                Create an account
              </Link>
            </>
          ) : (
            <>
              Already registered?{" "}
              <Link className="text-brand hover:underline" href={`/add-listing/login?next=${encodeURIComponent(next)}`}>
                Log in
              </Link>
            </>
          )}
        </p>
      )}
    </form>
  );
}
