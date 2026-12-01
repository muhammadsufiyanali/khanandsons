"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CloseIcon } from "./Icons";

type Item = { src: string; alt: string; tag: string };

export default function GalleryGrid({ items }: { items: Item[] }) {
  const tags = ["Sab", ...Array.from(new Set(items.map((i) => i.tag)))];
  const [tag, setTag] = useState("Sab");
  const [open, setOpen] = useState<Item | null>(null);
  const shown = tag === "Sab" ? items : items.filter((i) => i.tag === tag);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <div className="flex flex-wrap justify-center gap-2">
        {tags.map((t) => (
          <button key={t} type="button" onClick={() => setTag(t)}
            className={`rounded-full px-5 py-2 text-sm font-bold transition ${tag === t ? "bg-brand-600 text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-brand-300"}`}>
            {t}
          </button>
        ))}
      </div>

      <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {shown.map((it, i) => (
          <button key={it.src + i} type="button" onClick={() => setOpen(it)}
            className="group relative mb-4 block w-full overflow-hidden rounded-2xl break-inside-avoid">
            <Image src={it.src} alt={it.alt} width={800} height={i % 3 === 0 ? 1000 : 600}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className={`w-full object-cover transition duration-500 group-hover:scale-105 ${i % 3 === 0 ? "aspect-[4/5]" : "aspect-[4/3]"}`} />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 text-left text-sm font-semibold text-white opacity-0 transition group-hover:opacity-100">
              {it.alt}
            </span>
          </button>
        ))}
      </div>

      {open && (
        <div role="dialog" aria-modal="true" aria-label={open.alt} onClick={() => setOpen(null)}
          className="fixed inset-0 z-[60] grid place-items-center bg-black/85 p-4">
          <button type="button" aria-label="Band karein" onClick={() => setOpen(null)}
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
            <CloseIcon />
          </button>
          <div className="relative h-[80vh] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <Image src={open.src} alt={open.alt} fill sizes="100vw" className="object-contain" />
          </div>
          <p className="absolute bottom-6 text-sm font-semibold text-white">{open.alt}</p>
        </div>
      )}
    </>
  );
}
