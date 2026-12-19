"use client";
import { useMemo, useState } from "react";
import type { Gym } from "@/lib/types";
import GymCard from "./GymCard";

export default function GymLocator({ gyms, initialQuery = "" }: { gyms: Gym[]; initialQuery?: string }) {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [area, setArea] = useState(initialQuery);
  const [cityFilter, setCityFilter] = useState("");

  const cities = useMemo(
    () => Array.from(new Set(gyms.map((g) => g.city).filter(Boolean) as string[])).sort(),
    [gyms]
  );

  const results = useMemo(() => {
    const n = name.trim().toLowerCase();
    const c = city.trim().toLowerCase();
    const a = area.trim().toLowerCase();
    return gyms.filter((g) => {
      if (n && !g.name.toLowerCase().includes(n)) return false;
      if (c && !(g.city ?? "").toLowerCase().includes(c)) return false;
      if (cityFilter && g.city !== cityFilter) return false;
      if (a) {
        const hay = [g.area, g.address, g.pincode, g.city, g.state, g.name].join(" ").toLowerCase();
        if (!hay.includes(a)) return false;
      }
      return true;
    });
  }, [gyms, name, city, area, cityFilter]);

  const active = name || city || area || cityFilter;

  return (
    <div>
      <div className="card grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <label className="label" htmlFor="f-name">Gym name</label>
          <input id="f-name" className="input" placeholder="e.g. Nangloi" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label className="label" htmlFor="f-city">City</label>
          <input id="f-city" className="input" placeholder="e.g. Delhi" value={city} onChange={(e) => setCity(e.target.value)} />
        </div>
        <div>
          <label className="label" htmlFor="f-area">Area or PIN code</label>
          <input id="f-area" className="input" placeholder="Area / 110030" value={area} onChange={(e) => setArea(e.target.value)} />
        </div>
        <div>
          <label className="label" htmlFor="f-loc">Filter by location</label>
          <select id="f-loc" className="input" value={cityFilter} onChange={(e) => setCityFilter(e.target.value)}>
            <option value="">All locations</option>
            {cities.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="flex items-end">
          <button
            type="button"
            className="btn btn-ghost w-full"
            disabled={!active}
            onClick={() => {
              setName("");
              setCity("");
              setArea("");
              setCityFilter("");
            }}
          >
            Clear
          </button>
        </div>
      </div>

      <p className="mb-6 mt-8 text-sm text-zinc-400" role="status">
        {results.length} gym{results.length === 1 ? "" : "s"} found
      </p>

      {results.length === 0 ? (
        <div className="card p-10 text-center text-zinc-400">
          No gyms match your search. Try a different city, area or PIN code.
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((g) => (
            <GymCard key={g.id} gym={g} />
          ))}
        </div>
      )}
    </div>
  );
}
