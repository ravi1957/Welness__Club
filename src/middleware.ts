import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

// Protects /admin/* (admins only) and the listing submission / my-listings pages (signed-in users).
export async function middleware(req: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const path = req.nextUrl.pathname;

  const isAdminArea = path.startsWith("/admin") && path !== "/admin/login";
  const isUserArea =
    path === "/add-listing/places" ||
    path === "/add-listing/places/" ||
    path.startsWith("/add-listing/my-listings");
  if (!isAdminArea && !isUserArea) return NextResponse.next();

  const loginPath = isAdminArea ? "/admin/login" : "/add-listing/login";
  const redirectTo = (to: string) => {
    const u = req.nextUrl.clone();
    u.pathname = to;
    u.search = "";
    u.searchParams.set("next", path);
    return NextResponse.redirect(u);
  };

  if (!url || !key) return redirectTo(loginPath);

  let res = NextResponse.next({ request: req });
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list: { name: string; value: string; options: CookieOptions }[]) => {
        list.forEach(({ name, value }) => req.cookies.set(name, value));
        res = NextResponse.next({ request: req });
        list.forEach(({ name, value, options }) =>
          res.cookies.set(name, value, options)
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return redirectTo(loginPath);

  if (isAdminArea) {
    const { data } = await supabase
      .from("profiles")
      .select("is_admin")
      .eq("id", user.id)
      .single();
    if (!data?.is_admin) return redirectTo("/admin/login");
  }
  return res;
}

export const config = {
  matcher: ["/admin/:path*", "/add-listing/:path*"],
};
