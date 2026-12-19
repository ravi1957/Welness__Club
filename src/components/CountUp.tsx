"use client";
import { useEffect, useRef, useState } from "react";

/** Animates numbers inside strings like "170+" or "25,000+". Non-numeric values are shown as-is. */
export default function CountUp({ value }: { value: string }) {
  const m = value.match(/^(\D*)([\d,]+)(.*)$/);
  const target = m ? parseInt(m[2].replace(/,/g, ""), 10) : NaN;
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!m || Number.isNaN(target)) return;
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (reduce) return setN(target);
      const start = performance.now();
      const dur = 1600;
      const tick = (t: number) => {
        const p = Math.min((t - start) / dur, 1);
        setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  if (!m || Number.isNaN(target)) return <span>{value}</span>;
  return (
    <span ref={ref}>
      {m[1]}
      {n.toLocaleString("en-IN")}
      {m[3]}
    </span>
  );
}
