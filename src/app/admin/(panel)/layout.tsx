import Link from "next/link";
import { redirect } from "next/navigation";
import AdminNav from "@/components/admin/AdminNav";
import SignOutButton from "@/components/SignOutButton";
import { isConfigured } from "@/lib/data";
import { supabaseServer } from "@/lib/supabase/server";

export const metadata = { title: { default: "Admin", template: "%s | Admin" }, robots: { index: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // Second line of defence: middleware already blocks non-admins.
  if (!isConfigured) redirect("/admin/login");
  const sb = supabaseServer();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: prof } = await sb.from("profiles").select("is_admin").eq("id", user.id).single();
  if (!prof?.is_admin) redirect("/admin/login");

  return (
    <div className="container-x grid gap-8 py-8 lg:grid-cols-[240px_1fr]">
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="mb-4 flex items-center justify-between lg:block">
          <p className="font-display text-2xl font-bold uppercase">Admin</p>
          <p className="hidden truncate text-xs text-zinc-500 lg:mb-3 lg:block">{user.email}</p>
        </div>
        <AdminNav />
        <div className="mt-4 hidden gap-2 lg:flex">
          <Link href="/" className="btn btn-ghost btn-sm">View site</Link>
          <SignOutButton to="/admin/login" />
        </div>
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
