import type { Metadata } from "next";
import AuthForm from "@/components/AuthForm";
import { safeNext } from "@/lib/utils";

export const metadata: Metadata = { title: "Create account" };

export default function RegisterPage({ searchParams }: { searchParams: { next?: string } }) {
  return (
    <section className="section container-x">
      <AuthForm mode="register" next={safeNext(searchParams.next, "/add-listing/places")} />
    </section>
  );
}
