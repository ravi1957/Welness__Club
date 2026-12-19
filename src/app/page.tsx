import Link from "next/link";
import CountUp from "@/components/CountUp";
import Img from "@/components/Img";
import ProgramCard from "@/components/ProgramCard";
import Reveal from "@/components/Reveal";
import VideoGallery from "@/components/VideoGallery";
import { SITE, WHY_FRANCHISE } from "@/lib/constants";
import { getPrograms, getSettings, getTestimonials } from "@/lib/data";

const HEADLINE = ["Transform", "your", "fitness", "journey"];

export default async function HomePage() {
  const [settings, programs, testimonials] = await Promise.all([
    getSettings(),
    getPrograms(),
    getTestimonials(),
  ]);
  const stats = settings.stats.filter((s) => s.visible && s.value.trim());

  return (
    <>
      {/* HERO */}
      <section className="relative isolate flex min-h-[calc(100vh-72px)] items-center overflow-hidden">
        <Img
          src={SITE.heroImage}
          alt="Weight training at The Wellness Club Gym Xpress"
          className="absolute inset-0 -z-20 h-full w-full animate-zoom object-cover"
          priority
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/80 to-ink/30" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-transparent to-ink/60" />
        <div className="absolute -right-40 top-1/4 -z-10 h-[500px] w-[500px] rounded-full bg-brand/20 blur-[120px]" />
        <div className="container-x py-20">
          <span className="eyebrow animate-rise">India &amp; Nepal · Gym Xpress</span>
          <h1 className="font-display text-[clamp(3.6rem,11vw,9rem)] font-extrabold uppercase leading-[0.88]">
            {HEADLINE.map((w, i) => (
              <span
                key={w}
                className={`mr-[0.25em] inline-block animate-rise ${i === 3 ? "text-brand" : ""}`}
                style={{ animationDelay: `${150 + i * 140}ms` }}
              >
                {w}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-lg animate-rise text-lg text-zinc-300 [animation-delay:800ms]">
            India&apos;s Growing Fitness &amp; Gym Franchise Network.
          </p>
          <div className="mt-9 flex animate-rise flex-wrap gap-3 [animation-delay:950ms]">
            <Link href="/location" className="btn btn-primary">Find Your Gym</Link>
            <Link href="/franchise" className="btn btn-ghost">Own a Franchise →</Link>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="overflow-hidden whitespace-nowrap border-y border-white/10 bg-ink-soft" aria-hidden>
        <div className="inline-block animate-slide py-4 font-display text-2xl font-bold uppercase tracking-wider text-zinc-500">
          {[0, 1].map((k) => (
            <span key={k}>
              {programs.map((p) => (
                <span key={p.slug + k}>
                  {p.title}
                  <span className="mx-6 text-brand">●</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section className="section">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">About us</span>
            <h2 className="h2">A fit and confident India, one workout at a time.</h2>
            <p className="mt-6 text-zinc-400">
              The Wellness Club Gym Xpress is a gym and fitness franchise brand with a presence across India and
              Nepal. We combine quality training, innovation and an exceptional member experience, guided by
              positivity, passion and progress.
            </p>
            <p className="mt-4 text-zinc-400">
              Our mission is to empower every individual to achieve holistic wellness: mind, body and soul.
            </p>
            <div className="mt-8 flex gap-3">
              <Link href="/why-join-us" className="btn btn-primary">Why join us</Link>
              <Link href="/training" className="btn btn-ghost">Our training</Link>
            </div>
          </Reveal>
          <Reveal delay={150} className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {[
              ["Mission", "Empower every individual to achieve holistic wellness: mind, body and soul."],
              ["Vision", "A fit and confident India, one workout at a time."],
              ["Goals", "Quality training, innovation and an exceptional member experience."],
            ].map(([t, d]) => (
              <div key={t} className="card border-l-4 border-l-brand p-6">
                <h3 className="font-display text-2xl font-bold uppercase text-gold">{t}</h3>
                <p className="mt-1 text-sm text-zinc-400">{d}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      {stats.length > 0 && (
        <section className="border-y border-white/10 bg-gradient-to-br from-brand/15 via-ink to-ink py-16">
          <div className="container-x">
            <Reveal>
              <span className="eyebrow">Our achievements</span>
            </Reveal>
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((s) => (
                <Reveal key={s.label}>
                  <div className="font-display text-7xl font-extrabold leading-none text-white">
                    <CountUp value={s.value} />
                  </div>
                  <div className="mt-2 text-sm font-semibold uppercase tracking-widest text-brand">{s.label}</div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PROGRAMS */}
      <section className="section">
        <div className="container-x">
          <Reveal className="mb-12 max-w-2xl">
            <span className="eyebrow">Our training programs</span>
            <h2 className="h2">Train your way</h2>
            <p className="mt-4 text-zinc-400">From heavy iron to gentle flow, there is a program for every level.</p>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {programs.slice(0, 6).map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 100}>
                <ProgramCard p={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY FRANCHISE */}
      <section className="section bg-ink-soft">
        <div className="container-x">
          <Reveal className="mb-12 max-w-2xl">
            <span className="eyebrow">Franchise</span>
            <h2 className="h2">Why franchise with us</h2>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {WHY_FRANCHISE.map((w, i) => (
              <Reveal key={w.t} delay={i * 80}>
                <div className="card h-full p-6 transition hover:-translate-y-1 hover:border-brand/60">
                  <div className="font-display text-5xl font-extrabold text-brand/80">0{i + 1}</div>
                  <h3 className="mt-3 font-display text-2xl font-bold uppercase">{w.t}</h3>
                  <p className="mt-2 text-sm text-zinc-400">{w.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10">
            <Link href="/franchise" className="btn btn-primary">Explore the franchise</Link>
          </div>
        </div>
      </section>

      {/* VIDEOS */}
      <section className="section">
        <div className="container-x">
          <Reveal className="mb-12 max-w-2xl">
            <span className="eyebrow">Video gallery</span>
            <h2 className="h2">Inside the club</h2>
          </Reveal>
          <VideoGallery videos={settings.videos} />
        </div>
      </section>

      {/* FIND YOUR GYM */}
      <section className="pb-20 sm:pb-28">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-3xl bg-brand p-8 sm:p-14">
            <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/10 blur-2xl" />
            <h2 className="h2 relative text-white">Find your gym</h2>
            <p className="relative mt-3 max-w-lg text-white/90">
              Search by city, area or PIN code and explore gyms near you.
            </p>
            <form action="/location" className="relative mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
              <input
                name="q"
                aria-label="City, area or PIN code"
                placeholder="City, area or PIN code"
                className="w-full rounded-full border-0 bg-white px-6 py-3.5 text-sm text-black placeholder:text-zinc-500 focus:outline-none focus:ring-4 focus:ring-black/20"
              />
              <button className="btn bg-ink text-white hover:bg-black">Explore nearby gyms</button>
            </form>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      {testimonials.length > 0 && (
        <section className="section bg-ink-soft">
          <div className="container-x">
            <Reveal className="mb-12 max-w-2xl">
              <span className="eyebrow">Testimonials</span>
              <h2 className="h2">What members say</h2>
            </Reveal>
            <div className="grid gap-6 md:grid-cols-3">
              {testimonials.slice(0, 6).map((t, i) => (
                <Reveal key={t.id} delay={(i % 3) * 100}>
                  <figure className="card h-full p-7">
                    <div className="font-display text-6xl leading-none text-brand">“</div>
                    <blockquote className="mt-2 text-zinc-300">{t.quote}</blockquote>
                    <figcaption className="mt-5 text-sm">
                      <span className="font-semibold text-white">{t.name}</span>
                      {t.role && <span className="text-zinc-500"> · {t.role}</span>}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_50%_0%,rgba(255,77,26,0.25),transparent)]" />
        <Reveal className="container-x text-center">
          <h2 className="h2 mx-auto max-w-3xl sm:text-7xl">Start your fitness business today</h2>
          <p className="mx-auto mt-5 max-w-lg text-zinc-400">
            Talk to our franchise team and find out how to open your own Gym Xpress.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/franchise#enquire" className="btn btn-primary">Open your gym</Link>
            <Link href="/contact" className="btn btn-ghost">Contact us</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
