"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CloseIcon } from "./Icons";

type Photo = { src: string; alt: string };

export default function LoadingGallery({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % photos.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + photos.length) % photos.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, photos.length]);

  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        {photos.map((p, i) => (
          <button key={p.src} type="button" onClick={() => setOpen(i)}
            className={`group relative overflow-hidden bg-neutral-200 ${i === 0 ? "row-span-2 aspect-[3/4] md:aspect-auto" : "aspect-[4/3]"}`}>
            <Image src={p.src} alt={p.alt} fill sizes="(max-width: 768px) 50vw, 33vw" className="object-cover transition duration-500 group-hover:scale-105" />
            <span className="absolute inset-0 bg-black/0 transition group-hover:bg-black/20" />
          </button>
        ))}
      </div>

      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label={photos[open].alt} onClick={() => setOpen(null)}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-black/90 p-4">
          <button type="button" aria-label="Close" onClick={() => setOpen(null)} className="absolute right-4 top-4 p-2 text-white">
            <CloseIcon className="h-8 w-8" />
          </button>
          <div className="relative h-[78vh] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <Image src={photos[open].src} alt={photos[open].alt} fill sizes="100vw" className="object-contain" />
          </div>
          <p className="mt-4 text-sm text-white/80">{photos[open].alt}</p>
        </div>
      )}
    </>
  );
}
