import type { Metadata } from "next";
import AuthForm from "@/components/AuthForm";
import { safeNext } from "@/lib/utils";

export const metadata: Metadata = { title: "Admin login", robots: { index: false } };

export default function AdminLogin({ searchParams }: { searchParams: { next?: string } }) {
  return (
    <section className="section container-x">
      <AuthForm mode="login" admin next={safeNext(searchParams.next, "/admin")} />
    </section>
  );
}
