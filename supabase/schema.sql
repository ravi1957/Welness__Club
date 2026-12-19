-- =====================================================================
-- The Wellness Club Gym Xpress : Supabase schema
-- Run this whole file once in the Supabase SQL editor.
-- Then make yourself admin:
--   update public.profiles set is_admin = true where email = 'you@example.com';
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------- profiles ----------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean language sql security definer set search_path = public stable as $$
  select coalesce((select is_admin from public.profiles where id = auth.uid()), false);
$$;

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
drop policy if exists "profiles read own or admin" on public.profiles;
create policy "profiles read own or admin" on public.profiles
  for select using (id = auth.uid() or public.is_admin());
drop policy if exists "profiles admin update" on public.profiles;
create policy "profiles admin update" on public.profiles
  for update using (public.is_admin()) with check (public.is_admin());

-- ---------- gyms ----------
create table if not exists public.gyms (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  city text,
  area text,
  state text,
  address text,
  pincode text,
  phone text,
  description text,
  facilities text[] not null default '{}',
  photos text[] not null default '{}',
  maps_query text,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  owner_id uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

alter table public.gyms enable row level security;
drop policy if exists "gyms public read approved" on public.gyms;
create policy "gyms public read approved" on public.gyms
  for select using (status = 'approved' or owner_id = auth.uid() or public.is_admin());
drop policy if exists "gyms users submit pending" on public.gyms;
create policy "gyms users submit pending" on public.gyms
  for insert to authenticated
  with check (owner_id = auth.uid() and status = 'pending');
drop policy if exists "gyms admin all" on public.gyms;
create policy "gyms admin all" on public.gyms
  for all using (public.is_admin()) with check (public.is_admin());

-- ---------- enquiries (franchise / membership / contact) ----------
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('franchise','membership','contact')),
  full_name text not null,
  email text not null,
  phone text,
  city text,
  state text,
  budget text,
  preferred_location text,
  subject text,
  message text,
  gym_id uuid references public.gyms(id) on delete set null,
  status text not null default 'new' check (status in ('new','contacted','closed')),
  created_at timestamptz not null default now()
);

alter table public.enquiries enable row level security;
drop policy if exists "enquiries anyone can submit" on public.enquiries;
create policy "enquiries anyone can submit" on public.enquiries
  for insert to anon, authenticated with check (status = 'new');
drop policy if exists "enquiries admin all" on public.enquiries;
create policy "enquiries admin all" on public.enquiries
  for all using (public.is_admin()) with check (public.is_admin());

-- ---------- newsletter ----------
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  created_at timestamptz not null default now()
);
alter table public.newsletter_subscribers enable row level security;
drop policy if exists "newsletter anyone can subscribe" on public.newsletter_subscribers;
create policy "newsletter anyone can subscribe" on public.newsletter_subscribers
  for insert to anon, authenticated with check (true);
drop policy if exists "newsletter admin all" on public.newsletter_subscribers;
create policy "newsletter admin all" on public.newsletter_subscribers
  for all using (public.is_admin()) with check (public.is_admin());

-- ---------- programs ----------
create table if not exists public.programs (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  short text not null default '',
  description text not null default '',
  benefits text[] not null default '{}',
  level text not null default 'All levels',
  image text not null default '',
  sort int not null default 0,
  published boolean not null default true
);
alter table public.programs enable row level security;
drop policy if exists "programs public read" on public.programs;
create policy "programs public read" on public.programs for select using (published or public.is_admin());
drop policy if exists "programs admin all" on public.programs;
create policy "programs admin all" on public.programs for all using (public.is_admin()) with check (public.is_admin());

-- ---------- testimonials ----------
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text,
  quote text not null,
  published boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.testimonials enable row level security;
drop policy if exists "testimonials public read" on public.testimonials;
create policy "testimonials public read" on public.testimonials for select using (published or public.is_admin());
drop policy if exists "testimonials admin all" on public.testimonials;
create policy "testimonials admin all" on public.testimonials for all using (public.is_admin()) with check (public.is_admin());

-- ---------- faqs ----------
create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  category text not null check (category in ('Financial','Operational','Marketing')),
  question text not null,
  answer text not null,
  sort int not null default 0,
  published boolean not null default true
);
alter table public.faqs enable row level security;
drop policy if exists "faqs public read" on public.faqs;
create policy "faqs public read" on public.faqs for select using (published or public.is_admin());
drop policy if exists "faqs admin all" on public.faqs;
create policy "faqs admin all" on public.faqs for all using (public.is_admin()) with check (public.is_admin());

-- ---------- site settings (stats, franchise figures, contact, videos) ----------
create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null
);
alter table public.site_settings enable row level security;
drop policy if exists "settings public read" on public.site_settings;
create policy "settings public read" on public.site_settings for select using (true);
drop policy if exists "settings admin all" on public.site_settings;
create policy "settings admin all" on public.site_settings for all using (public.is_admin()) with check (public.is_admin());

-- ---------- storage ----------
insert into storage.buckets (id, name, public) values ('media', 'media', true)
on conflict (id) do nothing;

drop policy if exists "media public read" on storage.objects;
create policy "media public read" on storage.objects for select using (bucket_id = 'media');
drop policy if exists "media upload own folder or admin" on storage.objects;
create policy "media upload own folder or admin" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'media'
    and (public.is_admin() or (storage.foldername(name))[1] = auth.uid()::text)
  );
drop policy if exists "media admin delete" on storage.objects;
create policy "media admin delete" on storage.objects
  for delete to authenticated using (bucket_id = 'media' and public.is_admin());

-- =====================================================================
-- SEED DATA (everything below is editable from the admin dashboard)
-- Only facts from the existing website are used. Missing addresses and
-- phone numbers are left empty on purpose. Nothing is invented.
-- =====================================================================

insert into public.site_settings (key, value) values
('stats', '[
  {"label":"Franchise Network","value":"170+","visible":true},
  {"label":"Members Served","value":"","visible":false},
  {"label":"Locations","value":"","visible":false},
  {"label":"Years of Experience","value":"","visible":false}
]'::jsonb),
('franchise', '{
  "brand_fee":"","investment":"","duration":"","returns":"","royalty":"",
  "zero_royalty_verified":false
}'::jsonb),
('contact', '{
  "phone":"+91 72919 94495","whatsapp":"917291994495",
  "email":"franchise@wellnessclub.co.in",
  "address":"384/2, Plot No.-1, 100 Feet Rd, opp. Union Bank, Ghitorni, New Delhi 110030",
  "instagram":"","facebook":""
}'::jsonb),
('videos', '[
  {"title":"Part 1","youtubeId":"XHOmBV4js_E"},
  {"title":"Part 2","youtubeId":"XHOmBV4js_E"},
  {"title":"Part 3","youtubeId":"XHOmBV4js_E"}
]'::jsonb)
on conflict (key) do nothing;

insert into public.programs (slug, title, short, description, benefits, level, image, sort) values
('cardio-strength','Cardio & Strength','A dedicated zone to build stamina and functional strength.',
 'Our Cardio & Strength zone combines cardio equipment with strength training so you can build endurance and power in one session.',
 '{"Builds stamina and heart health","Supports weight management","Improves everyday strength"}','All levels',
 'https://wellnessclub.co.in/wp-content/uploads/2025/11/WhatsApp-Image-2025-11-08-at-12.55.56-400x265.jpeg',1),
('weight-lifting','Weight Lifting','Lift yourself to new levels of strength, discipline and confidence.',
 'Progressive resistance training with free weights and machines, focused on strength, discipline and confidence.',
 '{"Builds muscle and strength","Develops discipline and confidence","Improves bone and joint health"}','Beginner to advanced',
 'https://wellnessclub.co.in/wp-content/uploads/2025/11/WhatsApp-Image-2025-11-08-at-12.36.16-400x265.jpeg',2),
('body-balance','Body Balance','A blend of yoga, pilates and functional strength.',
 'Body Balance blends yoga, pilates and functional strength into one well-rounded session for body and mind.',
 '{"Improves balance and posture","Builds core strength","Reduces stress"}','All levels',
 'https://wellnessclub.co.in/wp-content/uploads/2025/11/WhatsApp-Image-2025-11-08-at-12.37.27-400x265.jpeg',3),
('muscle-stretching','Muscle Stretching','Improve flexibility and recover better.',
 'Guided stretching sessions that loosen tight muscles, improve flexibility and support recovery between workouts.',
 '{"Improves flexibility","Eases muscle tension","Supports recovery"}','All levels',
 'https://wellnessclub.co.in/wp-content/uploads/2025/11/WhatsApp-Image-2025-11-08-at-12.37.27-1-400x265.jpeg',4),
('basic-yoga','Basic Yoga','Foundational poses and breathing for body and mind.',
 'An introduction to yoga fundamentals: foundational poses, breathing and mindful movement.',
 '{"Improves flexibility","Calms the mind","Builds body awareness"}','Beginner',
 'https://wellnessclub.co.in/wp-content/uploads/2025/11/WhatsApp-Image-2025-11-08-at-12.39.15-400x265.jpeg',5),
('beginner-pilates','Beginner Pilates','Core-focused movement for posture and control.',
 'An introduction to pilates principles with a focus on core strength, posture and controlled movement.',
 '{"Strengthens the core","Improves posture","Builds control and stability"}','Beginner',
 'https://wellnessclub.co.in/wp-content/uploads/2021/06/service-6.jpg',6)
on conflict (slug) do nothing;

-- Reference gym locations. Addresses and phone numbers are intentionally left blank.
insert into public.gyms (slug, name, city, area, state, status, facilities) values
('sitapur','The Wellness Club Gym Xpress, Sitapur','Sitapur',null,null,'approved','{}'),
('nangloi-delhi','The Wellness Club Gym Xpress, Nangloi','Delhi','Nangloi','Delhi','approved','{}'),
('dlf-moti-nagar','The Wellness Club Gym Xpress, DLF Moti Nagar','Delhi','DLF Moti Nagar','Delhi','approved','{}'),
('kabir-nagar-delhi','The Wellness Club Gym Xpress, Kabir Nagar','Delhi','Kabir Nagar','Delhi','approved','{}'),
('ghitorni-delhi','The Wellness Club Gym Xpress, Ghitorni','Delhi','Ghitorni','Delhi','approved','{}')
on conflict (slug) do nothing;

-- FAQ answers avoid any figures. Edit them once your numbers are confirmed.
insert into public.faqs (category, question, answer, sort) values
('Financial','What is the investment required to open a gym?','Investment details are shared by our franchise team during consultation. Please submit an enquiry and we will walk you through the figures.',1),
('Financial','Are there any royalty fees?','The royalty structure is confirmed during consultation. Contact the franchise team for the current terms.',2),
('Operational','How do I open a Gym Xpress?','Submit an enquiry, speak with our team, select a location, sign the agreement, set up your gym and launch. See the franchise process above.',3),
('Operational','Can I own more than one gym?','Multi-gym ownership is something the franchise team can discuss with you during consultation.',4),
('Marketing','Will I get help with marketing?','Marketing support is part of the franchise offering. The team will explain exactly what is included when you enquire.',5),
('Marketing','How can I promote my gym locally?','Our team guides franchisees on local promotion. Reach out after you enquire and we will share the details.',6);
