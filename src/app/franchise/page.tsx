import type { Metadata } from "next";
import Link from "next/link";
import EnquiryForm from "@/components/EnquiryForm";
import FaqTabs from "@/components/FaqTabs";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { FRANCHISE_STEPS, SITE } from "@/lib/constants";
import { getFaqs, getSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Gym Franchise",
  description: "Open your own Wellness Club Gym Xpress. Explore the franchise opportunity, process and FAQs.",
};

export default async function FranchisePage() {
  const [settings, faqs] = await Promise.all([getSettings(), getFaqs()]);
  const f = settings.franchise;

  const cards = [
    { t: "Brand Fees", v: f.brand_fee },
    { t: "Estimated Investment", v: f.investment },
    { t: "Franchise Duration", v: f.duration },
    { t: "Expected Returns", v: f.returns },
    { t: "Royalty Structure", v: f.royalty },
  ];

  const reasons = [
    ...(f.zero_royalty_verified ? ["Zero royalty fee"] : []),
    "Pre-sales support",
    "Marketing support",
    "Staff training",
    "Business assistance",
    "Multi-gym ownership opportunities",
  ];

  return (
    <>
      <PageHero
        eyebrow="Franchise"
        title="Invest in a fitness franchise model designed for growth"
        subtitle="Join the Wellness Club Gym Xpress network across India and Nepal."
        image={SITE.heroImage}
      >
        <Link href="#enquire" className="btn btn-primary">Open your gym</Link>
        <Link href="#process" className="btn btn-ghost">How it works</Link>
      </PageHero>

      {/* OPPORTUNITY */}
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">Business opportunity</span>
            <h2 className="h2">A growing brand in a growing market</h2>
          </Reveal>
          <Reveal delay={120} className="space-y-4 text-zinc-400">
            <p>
              The Wellness Club Gym Xpress is a gym franchise brand operating across India and Nepal, built around
              quality training, innovation and a member-first culture.
            </p>
            <p>
              As a franchise partner you run your own gym under a recognised brand, offering members cardio,
              strength, yoga, pilates and more, with guidance from our team along the way.
            </p>
            {settings.stats[0]?.visible && settings.stats[0].value && (
              <p className="font-semibold text-white">
                {settings.stats[0].label}: {settings.stats[0].value}
              </p>
            )}
          </Reveal>
        </div>
      </section>

      {/* INVESTMENT */}
      <section className="section bg-ink-soft">
        <div className="container-x">
          <Reveal className="mb-12 max-w-2xl">
            <span className="eyebrow">Investment details</span>
            <h2 className="h2">Know the numbers</h2>
            <p className="mt-4 text-zinc-400">
              Financial terms are confirmed by our franchise team so you always get accurate, current information.
            </p>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((c, i) => (
              <Reveal key={c.t} delay={i * 70}>
                <div className="card h-full p-7 transition hover:-translate-y-1 hover:border-brand/60">
                  <div className="text-xs font-semibold uppercase tracking-widest text-brand">{c.t}</div>
                  {c.v.trim() ? (
                    <div className="mt-3 font-display text-4xl font-bold uppercase leading-tight">{c.v}</div>
                  ) : (
                    <>
                      <div className="mt-3 font-display text-3xl font-bold uppercase leading-tight text-zinc-300">
                        Shared in consultation
                      </div>
                      <Link href="#enquire" className="mt-3 inline-block text-sm text-brand hover:underline">
                        Request details →
                      </Link>
                    </>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="section">
        <div className="container-x">
          <Reveal className="mb-12 max-w-2xl">
            <span className="eyebrow">Why choose our franchise?</span>
            <h2 className="h2">Support at every stage</h2>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r, i) => (
              <Reveal key={r} delay={i * 60}>
                <div className="card flex items-center gap-4 p-6">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand/15 text-brand">✓</span>
                  <span className="font-semibold">{r}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="section scroll-mt-20 bg-ink-soft">
        <div className="container-x">
          <Reveal className="mb-14 max-w-2xl">
            <span className="eyebrow">Franchise process</span>
            <h2 className="h2">Six steps to launch</h2>
          </Reveal>
          <ol className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FRANCHISE_STEPS.map((s, i) => (
              <Reveal key={s.t} delay={i * 80}>
                <li className="card relative h-full p-7">
                  <span className="font-display text-7xl font-extrabold leading-none text-brand/30">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-display text-3xl font-bold uppercase">{s.t}</h3>
                  <p className="mt-2 text-sm text-zinc-400">{s.d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ENQUIRY */}
      <section id="enquire" className="section scroll-mt-20">
        <div className="container-x grid gap-12 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <span className="eyebrow">Franchise enquiry</span>
            <h2 className="h2">Open your gym</h2>
            <p className="mt-5 text-zinc-400">
              Tell us a little about yourself and where you would like to open. Our franchise team will contact you.
            </p>
            <p className="mt-6 text-sm text-zinc-500">
              Prefer to talk? Call{" "}
              <a href={`tel:${settings.contact.phone.replace(/[^\d+]/g, "")}`} className="text-brand">
                {settings.contact.phone}
              </a>
            </p>
          </Reveal>
          <div className="lg:col-span-3">
            <EnquiryForm kind="franchise" defaultSubject="Franchise enquiry" submitLabel="Open My Gym" />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-ink-soft">
        <div className="container-x max-w-3xl">
          <Reveal className="mb-10">
            <span className="eyebrow">FAQ</span>
            <h2 className="h2">Frequently asked questions</h2>
          </Reveal>
          <FaqTabs faqs={faqs} />
        </div>
      </section>
    </>
  );
}
