"use client";
import { useState } from "react";
import type { VideoItem } from "@/lib/types";

export default function VideoGallery({ videos }: { videos: VideoItem[] }) {
  const [playing, setPlaying] = useState<number | null>(null);
  if (!videos.length) return null;
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {videos.map((v, i) => (
        <div key={i} className="card group overflow-hidden transition hover:border-brand/60">
          <div className="relative aspect-video bg-black">
            {playing === i ? (
              <iframe
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}?autoplay=1&rel=0`}
                title={v.title}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button
                onClick={() => setPlaying(i)}
                aria-label={`Play ${v.title}`}
                className="absolute inset-0 h-full w-full"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://img.youtube.com/vi/${v.youtubeId}/hqdefault.jpg`}
                  alt=""
                  className="h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                />
                <span className="absolute inset-0 grid place-items-center bg-black/30">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-brand pl-1 text-2xl text-white shadow-xl transition group-hover:scale-110">
                    ▶
                  </span>
                </span>
              </button>
            )}
          </div>
          <div className="p-5">
            <h3 className="font-display text-2xl font-bold uppercase">{v.title}</h3>
          </div>
        </div>
      ))}
    </div>
  );
}
