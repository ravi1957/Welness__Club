import type { ReactNode } from "react";
import Img from "./Img";

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/10">
      <Img src={image} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" priority />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/50" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink to-transparent" />
      <div className="container-x py-24 sm:py-32">
        <span className="eyebrow animate-rise">{eyebrow}</span>
        <h1 className="h2 max-w-3xl animate-rise [animation-delay:120ms] sm:text-7xl">{title}</h1>
        {subtitle && (
          <p className="mt-5 max-w-xl animate-rise text-lg text-zinc-300 [animation-delay:240ms]">{subtitle}</p>
        )}
        {children && <div className="mt-8 flex flex-wrap gap-3 animate-rise [animation-delay:360ms]">{children}</div>}
      </div>
    </section>
  );
}
