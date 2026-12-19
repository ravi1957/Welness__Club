import type { Metadata } from "next";
import AuthForm from "@/components/AuthForm";
import { safeNext } from "@/lib/utils";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage({ searchParams }: { searchParams: { next?: string } }) {
  return (
    <section className="section container-x">
      <AuthForm mode="login" next={safeNext(searchParams.next, "/add-listing/places")} />
    </section>
  );
}
