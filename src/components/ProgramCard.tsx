import Link from "next/link";
import type { Program } from "@/lib/types";
import Img from "./Img";

export default function ProgramCard({ p }: { p: Program }) {
  return (
    <article className="group card flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-2 hover:border-brand/60 hover:shadow-2xl hover:shadow-brand/10">
      <div className="relative aspect-[4/3] overflow-hidden bg-zinc-900">
        <Img
          src={p.image}
          alt={p.title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-card via-transparent to-transparent" />
        <span className="badge absolute left-4 top-4 bg-black/60 text-gold backdrop-blur">{p.level}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-3xl font-bold uppercase">{p.title}</h3>
        <p className="mt-2 flex-1 text-sm text-zinc-400">{p.short}</p>
        <Link href={`/training#${p.slug}`} className="btn btn-ghost btn-sm mt-5 self-start">
          Explore More <span aria-hidden>→</span>
        </Link>
      </div>
    </article>
  );
}
