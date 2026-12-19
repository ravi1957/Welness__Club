import type { Metadata } from "next";
import Link from "next/link";
import Img from "@/components/Img";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { SITE } from "@/lib/constants";
import { getPrograms } from "@/lib/data";

export const metadata: Metadata = {
  title: "Training Programs",
  description: "Cardio, strength, weight lifting, yoga, pilates, stretching and body balance programs.",
};

export default async function TrainingPage() {
  const programs = await getPrograms();
  return (
    <>
      <PageHero
        eyebrow="Training"
        title="Programs built for every level"
        subtitle="Strength, cardio, flexibility and mindful movement, all under one roof."
        image={SITE.heroImage}
      >
        <Link href="/contact?subject=Training%20enquiry" className="btn btn-primary">Enquire now</Link>
      </PageHero>

      <div className="container-x">
        {/* quick links */}
        <div className="-mt-6 mb-4 flex flex-wrap gap-2 py-6">
          {programs.map((p) => (
            <a key={p.slug} href={`#${p.slug}`} className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-zinc-300 transition hover:border-brand hover:text-brand">
              {p.title}
            </a>
          ))}
        </div>

        {programs.map((p, i) => (
          <section key={p.slug} id={p.slug} className="scroll-mt-24 border-t border-white/10 py-16 first:border-0 sm:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Reveal className={i % 2 ? "lg:order-2" : ""}>
                <div className="overflow-hidden rounded-3xl border border-white/10">
                  <Img src={p.image} alt={p.title} className="aspect-[4/3] w-full object-cover" />
                </div>
              </Reveal>
              <Reveal delay={120}>
                <span className="eyebrow">Program {String(i + 1).padStart(2, "0")}</span>
                <h2 className="h2">{p.title}</h2>
                <p className="mt-5 text-zinc-400">{p.description}</p>

                {p.benefits.length > 0 && (
                  <>
                    <h3 className="mt-8 text-xs font-semibold uppercase tracking-widest text-zinc-500">Benefits</h3>
                    <ul className="mt-3 space-y-2">
                      {p.benefits.map((b) => (
                        <li key={b} className="flex gap-3 text-sm text-zinc-300">
                          <span className="text-brand">✓</span> {b}
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                <p className="mt-6 text-sm">
                  <span className="text-zinc-500">Suitable for: </span>
                  <span className="font-semibold text-gold">{p.level}</span>
                </p>

                <Link
                  href={`/contact?subject=${encodeURIComponent(`Enquiry: ${p.title}`)}`}
                  className="btn btn-primary mt-8"
                >
                  Enquire Now
                </Link>
              </Reveal>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
