import type { Metadata } from "next";
import Link from "next/link";
import ListingForm from "@/components/ListingForm";
import SignOutButton from "@/components/SignOutButton";
import { isConfigured } from "@/lib/data";
import { supabaseServer } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Add a Gym Listing" };

export default async function AddListingPage() {
  let userId: string | null = null;
  if (isConfigured) {
    const {
      data: { user },
    } = await supabaseServer().auth.getUser();
    userId = user?.id ?? null;
  }

  return (
    <section className="section container-x">
      <div className="mx-auto mb-10 max-w-3xl">
        <span className="eyebrow">Add listing</span>
        <h1 className="h2">Submit your gym</h1>
        <p className="mt-4 text-zinc-400">
          Add your gym details and photos. Our team will review the listing before it goes live.
        </p>
        <div className="mt-5 flex gap-3">
          <Link href="/add-listing/my-listings" className="btn btn-ghost btn-sm">My listings</Link>
          <SignOutButton to="/add-listing/login" />
        </div>
      </div>
      {userId ? (
        <ListingForm userId={userId} />
      ) : (
        <div className="card mx-auto max-w-xl p-8 text-center">
          <p className="text-zinc-300">Please log in to submit a listing.</p>
          <Link href="/add-listing/login" className="btn btn-primary mt-5">Log in</Link>
        </div>
      )}
    </section>
  );
}
