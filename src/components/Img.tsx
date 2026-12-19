"use client";
import { useState } from "react";

/**
 * Tries the full-size WordPress image first (strips the "-400x265" thumbnail suffix)
 * and falls back to the given src if the large file does not exist.
 */
export default function Img({
  src,
  alt,
  className,
  priority,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const full = src.replace(/-\d+x\d+(\.[a-z]+)$/i, "$1");
  const [cur, setCur] = useState(full);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      key={src}
      src={cur}
      alt={alt}
      className={className}
      loading={priority ? "eager" : "lazy"}
      onError={() => {
        if (cur !== src) setCur(src);
      }}
    />
  );
}
