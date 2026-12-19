import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import EnquiryForm from "@/components/EnquiryForm";
import Img from "@/components/Img";
import { SITE } from "@/lib/constants";
import { getGym } from "@/lib/data";
import { directionsUrl, mapEmbedUrl, mapsQueryFor, telHref } from "@/lib/utils";

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const gym = await getGym(params.slug);
  return { title: gym ? gym.name : "Gym not found", description: gym?.description ?? undefined };
}

export default async function GymDetailPage({ params }: Props) {
  const gym = await getGym(params.slug);
  if (!gym) notFound();

  const place = [gym.area, gym.city, gym.state].filter(Boolean).join(", ");
  const q = mapsQueryFor(gym);
  const photos = gym.photos.length ? gym.photos : [SITE.defaultGymImage];

  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-white/10">
        <Img src={photos[0]} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" priority />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/80 to-ink/40" />
        <div className="container-x py-24 sm:py-32">
          <Link href="/location" className="text-sm text-zinc-400 hover:text-brand">← All gyms</Link>
          <h1 className="h2 mt-4 max-w-3xl sm:text-7xl">{gym.name}</h1>
          {place && <p className="mt-3 text-lg text-zinc-300">{place}</p>}
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#enquire" className="btn btn-primary">Enquire now</a>
            <a href={directionsUrl(q)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Get directions</a>
            {gym.phone && <a href={telHref(gym.phone)} className="btn btn-ghost">Call {gym.phone}</a>}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-3">
          <div className="space-y-12 lg:col-span-2">
            <div>
              <h2 className="font-display text-4xl font-bold uppercase">About this gym</h2>
              <p className="mt-4 text-zinc-400">
                {gym.description ??
                  "Details for this gym are being added. Contact the team for the latest information on timings, programs and memberships."}
              </p>
            </div>

            <div>
              <h2 className="font-display text-4xl font-bold uppercase">Facilities</h2>
              {gym.facilities.length ? (
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {gym.facilities.map((f) => (
                    <li key={f} className="card flex items-center gap-3 px-4 py-3 text-sm">
                      <span className="text-brand">✓</span> {f}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-zinc-500">Facilities for this location have not been listed yet.</p>
              )}
            </div>

            <div>
              <h2 className="font-display text-4xl font-bold uppercase">Photos</h2>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {photos.map((p, i) => (
                  <div key={i} className="aspect-[4/3] overflow-hidden rounded-xl bg-zinc-900">
                    <Img src={p} alt={`${gym.name} photo ${i + 1}`} className="h-full w-full object-cover" />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-display text-4xl font-bold uppercase">Map</h2>
              <div className="mt-5 overflow-hidden rounded-2xl border border-white/10">
                <iframe
                  title={`Map of ${gym.name}`}
                  src={mapEmbedUrl(q)}
                  className="h-96 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="card p-6">
              <h3 className="font-display text-2xl font-bold uppercase">Contact</h3>
              <dl className="mt-4 space-y-4 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-zinc-500">Address</dt>
                  <dd className="mt-1 text-zinc-300">
                    {gym.address ? [gym.address, gym.pincode].filter(Boolean).join(" - ") : "Address coming soon"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-zinc-500">Phone</dt>
                  <dd className="mt-1 text-zinc-300">
                    {gym.phone ? <a href={telHref(gym.phone)} className="hover:text-brand">{gym.phone}</a> : "Contact number coming soon"}
                  </dd>
                </div>
              </dl>
            </div>
            <div id="enquire" className="scroll-mt-24">
              <h3 className="mb-4 font-display text-3xl font-bold uppercase">Enquire about this gym</h3>
              <EnquiryForm
                kind="membership"
                gymId={gym.id.length > 20 ? gym.id : undefined}
                defaultLocation={gym.name}
                submitLabel="Send Enquiry"
              />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
