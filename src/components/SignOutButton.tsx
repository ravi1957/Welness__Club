"use client";
import { useRouter } from "next/navigation";
import { isConfigured, supabaseBrowser } from "@/lib/supabase/client";

export default function SignOutButton({ to = "/", className = "btn btn-ghost btn-sm" }: { to?: string; className?: string }) {
  const router = useRouter();
  return (
    <button
      className={className}
      onClick={async () => {
        if (isConfigured) await supabaseBrowser().auth.signOut();
        router.push(to);
        router.refresh();
      }}
    >
      Log out
    </button>
  );
}
