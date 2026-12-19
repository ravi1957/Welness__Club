import type { MetadataRoute } from "next";
import { getGyms } from "@/lib/data";
import { SITE } from "@/lib/constants";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const gyms = await getGyms();
  const pages = ["", "/location", "/franchise", "/training", "/why-join-us", "/contact", "/add-listing/places"];
  return [
    ...pages.map((p) => ({ url: `${SITE.url}${p}` })),
    ...gyms.map((g) => ({ url: `${SITE.url}/location/${g.slug}` })),
  ];
}
