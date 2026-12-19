import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { EQUIPMENT, LIFESTYLE, PILLARS, SERVICES, SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Why Join Us",
  description: "Support, convenience, tools and community. See what you get as a Wellness Club member.",
};

function Group({ title, items }: { title: string; items: string[] }) {
  return (
    <Reveal>
      <div className="card h-full p-7">
        <h3 className="font-display text-3xl font-bold uppercase text-gold">{title}</h3>
        <ul className="mt-5 space-y-3">
          {items.map((i) => (
            <li key={i} className="flex items-center gap-3 text-sm text-zinc-300">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-brand/15 text-[11px] text-brand">✓</span>
              {i}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

export default function WhyJoinUsPage() {
  return (
    <>
      <PageHero
        eyebrow="Why join us"
        title="More than a gym. A community."
        subtitle="Positivity, passion and progress, with a member-first approach."
        image={SITE.defaultGymImage}
      >
        <a href="#membership" className="btn btn-primary">Membership enquiry</a>
      </PageHero>

      <section className="section">
        <div className="container-x grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <Reveal key={p.t} delay={i * 80}>
              <div className="card h-full p-7 transition hover:-translate-y-1 hover:border-brand/60">
                <div className="font-display text-6xl font-extrabold leading-none text-brand/40">0{i + 1}</div>
                <h2 className="mt-3 font-display text-3xl font-bold uppercase">{p.t}</h2>
                <p className="mt-2 text-sm text-zinc-400">{p.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section bg-ink-soft">
        <div className="container-x">
          <Reveal className="mb-12 max-w-2xl">
            <span className="eyebrow">What you get</span>
            <h2 className="h2">Equipment, lifestyle &amp; services</h2>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            <Group title="Equipment" items={EQUIPMENT} />
            <Group title="Lifestyle" items={LIFESTYLE} />
            <Group title="Services" items={SERVICES} />
          </div>
          <p className="mt-6 text-xs text-zinc-500">
            Availability can vary by location. Check your local gym&apos;s page or ask the team.
          </p>
        </div>
      </section>

      <section id="membership" className="section scroll-mt-20">
        <div className="container-x grid gap-12 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <span className="eyebrow">Membership enquiry</span>
            <h2 className="h2">Ready to start?</h2>
            <p className="mt-5 text-zinc-400">
              Leave your details and the team at your nearest gym will get in touch about memberships.
            </p>
          </Reveal>
          <div className="lg:col-span-3">
            <EnquiryForm kind="membership" defaultSubject="Membership enquiry" submitLabel="Request Membership Info" />
          </div>
        </div>
      </section>
    </>
  );
}
