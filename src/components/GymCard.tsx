import Link from "next/link";
import { SITE } from "@/lib/constants";
import type { Gym } from "@/lib/types";
import { directionsUrl, mapsQueryFor, telHref } from "@/lib/utils";
import Img from "./Img";

export default function GymCard({ gym }: { gym: Gym }) {
  const place = [gym.area, gym.city, gym.state].filter(Boolean).join(", ");
  return (
    <article className="group card flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-brand/60">
      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
        <Img
          src={gym.photos[0] || SITE.defaultGymImage}
          alt={gym.name}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-card/90 to-transparent" />
        {place && <span className="badge absolute bottom-3 left-4 bg-brand text-white">{place}</span>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-2xl font-bold uppercase leading-tight">{gym.name}</h3>
        <dl className="mt-3 flex-1 space-y-1.5 text-sm text-zinc-400">
          <div>{gym.address ? [gym.address, gym.pincode].filter(Boolean).join(" - ") : "Address coming soon"}</div>
          <div>
            {gym.phone ? (
              <a href={telHref(gym.phone)} className="text-white hover:text-brand">
                {gym.phone}
              </a>
            ) : (
              "Contact number coming soon"
            )}
          </div>
        </dl>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link href={`/location/${gym.slug}`} className="btn btn-primary btn-sm">
            View Details
          </Link>
          <a
            href={directionsUrl(mapsQueryFor(gym))}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost btn-sm"
          >
            Directions
          </a>
        </div>
      </div>
    </article>
  );
}
