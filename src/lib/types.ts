export type GymStatus = "pending" | "approved" | "rejected";

export interface Gym {
  id: string;
  slug: string;
  name: string;
  city: string | null;
  area: string | null;
  state: string | null;
  address: string | null;
  pincode: string | null;
  phone: string | null;
  description: string | null;
  facilities: string[];
  photos: string[];
  maps_query: string | null;
  status: GymStatus;
  owner_id: string | null;
  created_at: string;
}

export interface Program {
  id: string;
  slug: string;
  title: string;
  short: string;
  description: string;
  benefits: string[];
  level: string;
  image: string;
  sort: number;
  published: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string | null;
  quote: string;
  published: boolean;
}

export interface Faq {
  id: string;
  category: "Financial" | "Operational" | "Marketing";
  question: string;
  answer: string;
  sort: number;
  published: boolean;
}

export interface Stat {
  label: string;
  value: string;
  visible: boolean;
}

export interface FranchiseInfo {
  brand_fee: string;
  investment: string;
  duration: string;
  returns: string;
  royalty: string;
  zero_royalty_verified: boolean;
}

export interface ContactInfo {
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  instagram: string;
  facebook: string;
}

export interface VideoItem {
  title: string;
  youtubeId: string;
}

export interface Settings {
  stats: Stat[];
  franchise: FranchiseInfo;
  contact: ContactInfo;
  videos: VideoItem[];
}

export type EnquiryType = "franchise" | "membership" | "contact";

export interface Enquiry {
  id: string;
  type: EnquiryType;
  full_name: string;
  email: string;
  phone: string | null;
  city: string | null;
  state: string | null;
  budget: string | null;
  preferred_location: string | null;
  subject: string | null;
  message: string | null;
  gym_id: string | null;
  status: "new" | "contacted" | "closed";
  created_at: string;
}
