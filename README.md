# The Wellness Club Gym Xpress: website

Next.js 14 (App Router) + TypeScript + Tailwind CSS + Supabase (database, auth, storage).

## Setup
1. Create a project at supabase.com.
2. Open **SQL Editor**, paste and run `supabase/schema.sql` (tables, row level security, storage bucket, seed data).
3. `cp .env.example .env.local` and fill in the Supabase URL and anon key (Project Settings, API).
4. In Supabase **Authentication, Providers**, keep Email enabled. For quick testing turn off "Confirm email".
5. `npm install` then `npm run dev` and open http://localhost:3000.
6. Register at `/add-listing/register`, then make that user an admin in the SQL editor:
   `update public.profiles set is_admin = true where email = 'you@example.com';`
7. Log in at `/admin/login`.

Without Supabase keys the public pages still render from built-in seed data, but forms and login show a "database not connected" message.

## Routes
| Route | Purpose |
|---|---|
| `/` | Home |
| `/location`, `/location/[slug]` | Gym locator and gym details |
| `/franchise` | Franchise landing page, process, enquiry form, FAQ |
| `/training` | Training programs |
| `/why-join-us` | Why join, equipment, lifestyle, services, membership form |
| `/contact` | Contact form |
| `/add-listing/register`, `/login`, `/places`, `/my-listings` | Listing submission (signed-in users) |
| `/admin/*` | Admin dashboard (admins only) |

## Security
* Row level security is enabled on every table (see `schema.sql`). The public can only insert enquiries and newsletter sign-ups and read published content.
* `/admin/*` is checked in middleware **and** in the admin layout against `profiles.is_admin`. Users cannot edit their own `is_admin`.
* User-submitted gym listings are always created as `pending` and only appear after admin approval.

## Content you must confirm before launch
* Gym addresses and phone numbers (left blank on purpose).
* Franchise figures (fees, investment, duration, returns, royalty). Edit under **Admin, Site content & figures**. The original site shows both "170+" and "149+" franchises: confirm the number.
* Testimonials (none seeded), social links, and photography. Images currently load from wellnessclub.co.in. Upload your own under **Admin, Images** and swap them in.
