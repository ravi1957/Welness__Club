// Used only when Supabase is not configured yet (or a query fails), so the site still renders.
// Mirrors the seed data in supabase/schema.sql.
import type { Faq, Gym, Program, Settings } from "./types";

const img = (f: string) => `https://wellnessclub.co.in/wp-content/uploads/${f}`;

export const SETTINGS_FALLBACK: Settings = {
  stats: [
    { label: "Franchise Network", value: "170+", visible: true },
    { label: "Members Served", value: "", visible: false },
    { label: "Locations", value: "", visible: false },
    { label: "Years of Experience", value: "", visible: false },
  ],
  franchise: {
    brand_fee: "",
    investment: "",
    duration: "",
    returns: "",
    royalty: "",
    zero_royalty_verified: false,
  },
  contact: {
    phone: "+91 72919 94495",
    whatsapp: "917291994495",
    email: "franchise@wellnessclub.co.in",
    address: "384/2, Plot No.-1, 100 Feet Rd, opp. Union Bank, Ghitorni, New Delhi 110030",
    instagram: "",
    facebook: "",
  },
  videos: [
    { title: "Part 1", youtubeId: "XHOmBV4js_E" },
    { title: "Part 2", youtubeId: "XHOmBV4js_E" },
    { title: "Part 3", youtubeId: "XHOmBV4js_E" },
  ],
};

export const PROGRAMS_FALLBACK: Program[] = [
  {
    slug: "cardio-strength",
    title: "Cardio & Strength",
    short: "A dedicated zone to build stamina and functional strength.",
    description:
      "Our Cardio & Strength zone combines cardio equipment with strength training so you can build endurance and power in one session.",
    benefits: ["Builds stamina and heart health", "Supports weight management", "Improves everyday strength"],
    level: "All levels",
    image: img("2025/11/WhatsApp-Image-2025-11-08-at-12.55.56-400x265.jpeg"),
  },
  {
    slug: "weight-lifting",
    title: "Weight Lifting",
    short: "Lift yourself to new levels of strength, discipline and confidence.",
    description:
      "Progressive resistance training with free weights and machines, focused on strength, discipline and confidence.",
    benefits: ["Builds muscle and strength", "Develops discipline and confidence", "Improves bone and joint health"],
    level: "Beginner to advanced",
    image: img("2025/11/WhatsApp-Image-2025-11-08-at-12.36.16-400x265.jpeg"),
  },
  {
    slug: "body-balance",
    title: "Body Balance",
    short: "A blend of yoga, pilates and functional strength.",
    description:
      "Body Balance blends yoga, pilates and functional strength into one well-rounded session for body and mind.",
    benefits: ["Improves balance and posture", "Builds core strength", "Reduces stress"],
    level: "All levels",
    image: img("2025/11/WhatsApp-Image-2025-11-08-at-12.37.27-400x265.jpeg"),
  },
  {
    slug: "muscle-stretching",
    title: "Muscle Stretching",
    short: "Improve flexibility and recover better.",
    description:
      "Guided stretching sessions that loosen tight muscles, improve flexibility and support recovery between workouts.",
    benefits: ["Improves flexibility", "Eases muscle tension", "Supports recovery"],
    level: "All levels",
    image: img("2025/11/WhatsApp-Image-2025-11-08-at-12.37.27-1-400x265.jpeg"),
  },
  {
    slug: "basic-yoga",
    title: "Basic Yoga",
    short: "Foundational poses and breathing for body and mind.",
    description: "An introduction to yoga fundamentals: foundational poses, breathing and mindful movement.",
    benefits: ["Improves flexibility", "Calms the mind", "Builds body awareness"],
    level: "Beginner",
    image: img("2025/11/WhatsApp-Image-2025-11-08-at-12.39.15-400x265.jpeg"),
  },
  {
    slug: "beginner-pilates",
    title: "Beginner Pilates",
    short: "Core-focused movement for posture and control.",
    description:
      "An introduction to pilates principles with a focus on core strength, posture and controlled movement.",
    benefits: ["Strengthens the core", "Improves posture", "Builds control and stability"],
    level: "Beginner",
    image: img("2021/06/service-6.jpg"),
  },
].map((p, i) => ({ ...p, id: p.slug, sort: i + 1, published: true }));

const g = (slug: string, name: string, city: string, area: string | null, state: string | null): Gym => ({
  id: slug,
  slug,
  name,
  city,
  area,
  state,
  address: null,
  pincode: null,
  phone: null,
  description: null,
  facilities: [],
  photos: [],
  maps_query: null,
  status: "approved",
  owner_id: null,
  created_at: "",
});

export const GYMS_FALLBACK: Gym[] = [
  g("sitapur", "The Wellness Club Gym Xpress, Sitapur", "Sitapur", null, null),
  g("nangloi-delhi", "The Wellness Club Gym Xpress, Nangloi", "Delhi", "Nangloi", "Delhi"),
  g("dlf-moti-nagar", "The Wellness Club Gym Xpress, DLF Moti Nagar", "Delhi", "DLF Moti Nagar", "Delhi"),
  g("kabir-nagar-delhi", "The Wellness Club Gym Xpress, Kabir Nagar", "Delhi", "Kabir Nagar", "Delhi"),
  g("ghitorni-delhi", "The Wellness Club Gym Xpress, Ghitorni", "Delhi", "Ghitorni", "Delhi"),
];

export const FAQS_FALLBACK: Faq[] = [
  ["Financial", "What is the investment required to open a gym?", "Investment details are shared by our franchise team during consultation. Please submit an enquiry and we will walk you through the figures."],
  ["Financial", "Are there any royalty fees?", "The royalty structure is confirmed during consultation. Contact the franchise team for the current terms."],
  ["Operational", "How do I open a Gym Xpress?", "Submit an enquiry, speak with our team, select a location, sign the agreement, set up your gym and launch. See the franchise process above."],
  ["Operational", "Can I own more than one gym?", "Multi-gym ownership is something the franchise team can discuss with you during consultation."],
  ["Marketing", "Will I get help with marketing?", "Marketing support is part of the franchise offering. The team will explain exactly what is included when you enquire."],
  ["Marketing", "How can I promote my gym locally?", "Our team guides franchisees on local promotion. Reach out after you enquire and we will share the details."],
].map(([category, question, answer], i) => ({
  id: String(i),
  category: category as Faq["category"],
  question,
  answer,
  sort: i + 1,
  published: true,
}));
