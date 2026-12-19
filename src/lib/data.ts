// Server-side data access for public pages. Falls back to local seed data when Supabase isn't configured.
import { createClient } from "@supabase/supabase-js";
import { unstable_noStore as noStore } from "next/cache";
import type { Faq, Gym, Program, Settings, Testimonial } from "./types";
import {
  FAQS_FALLBACK,
  GYMS_FALLBACK,
  PROGRAMS_FALLBACK,
  SETTINGS_FALLBACK,
} from "./fallback";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const isConfigured = Boolean(url && key);

function db() {
  return createClient(url!, key!, { auth: { persistSession: false } });
}

export async function getSettings(): Promise<Settings> {
  noStore();
  if (!isConfigured) return SETTINGS_FALLBACK;
  try {
    const { data, error } = await db().from("site_settings").select("key,value");
    if (error || !data) return SETTINGS_FALLBACK;
    const out: Settings = { ...SETTINGS_FALLBACK };
    for (const row of data) {
      if (row.key === "stats") out.stats = row.value;
      if (row.key === "videos") out.videos = row.value;
      if (row.key === "franchise") out.franchise = { ...SETTINGS_FALLBACK.franchise, ...row.value };
      if (row.key === "contact") out.contact = { ...SETTINGS_FALLBACK.contact, ...row.value };
    }
    return out;
  } catch {
    return SETTINGS_FALLBACK;
  }
}

export async function getPrograms(): Promise<Program[]> {
  noStore();
  if (!isConfigured) return PROGRAMS_FALLBACK;
  try {
    const { data, error } = await db()
      .from("programs")
      .select("*")
      .eq("published", true)
      .order("sort");
    return error || !data ? PROGRAMS_FALLBACK : (data as Program[]);
  } catch {
    return PROGRAMS_FALLBACK;
  }
}

export async function getGyms(): Promise<Gym[]> {
  noStore();
  if (!isConfigured) return GYMS_FALLBACK;
  try {
    const { data, error } = await db()
      .from("gyms")
      .select("*")
      .eq("status", "approved")
      .order("name");
    return error || !data ? GYMS_FALLBACK : (data as Gym[]);
  } catch {
    return GYMS_FALLBACK;
  }
}

export async function getGym(slug: string): Promise<Gym | null> {
  noStore();
  if (!isConfigured) return GYMS_FALLBACK.find((g) => g.slug === slug) ?? null;
  try {
    const { data } = await db()
      .from("gyms")
      .select("*")
      .eq("slug", slug)
      .eq("status", "approved")
      .maybeSingle();
    return (data as Gym) ?? null;
  } catch {
    return null;
  }
}

export async function getTestimonials(): Promise<Testimonial[]> {
  noStore();
  if (!isConfigured) return [];
  try {
    const { data } = await db()
      .from("testimonials")
      .select("*")
      .eq("published", true)
      .order("created_at", { ascending: false });
    return (data as Testimonial[]) ?? [];
  } catch {
    return [];
  }
}

export async function getFaqs(): Promise<Faq[]> {
  noStore();
  if (!isConfigured) return FAQS_FALLBACK;
  try {
    const { data, error } = await db()
      .from("faqs")
      .select("*")
      .eq("published", true)
      .order("sort");
    return error || !data ? FAQS_FALLBACK : (data as Faq[]);
  } catch {
    return FAQS_FALLBACK;
  }
}
