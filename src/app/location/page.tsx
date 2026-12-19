import type { Metadata } from "next";
import GymLocator from "@/components/GymLocator";
import PageHero from "@/components/PageHero";
import { SITE } from "@/lib/constants";
import { getGyms } from "@/lib/data";

export const metadata: Metadata = {
  title: "Find a Gym",
  description: "Search Wellness Club Gym Xpress locations by name, city, area or PIN code.",
};

export default async function LocationPage({ searchParams }: { searchParams: { q?: string } }) {
  const gyms = await getGyms();
  return (
    <>
      <PageHero
        eyebrow="Find a gym"
        title="Find a gym near you"
        subtitle="Search by name, city, area or PIN code."
        image={SITE.defaultGymImage}
      />
      <section className="section">
        <div className="container-x">
          <GymLocator gyms={gyms} initialQuery={searchParams.q ?? ""} />
        </div>
      </section>
    </>
  );
}
