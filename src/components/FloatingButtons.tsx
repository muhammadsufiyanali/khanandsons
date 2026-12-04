"use client";

import { useEffect, useState } from "react";
import { whatsappLink } from "@/lib/site";
import { UpIcon, WhatsAppIcon } from "./Icons";

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {showTop && (
        <a href="#home" aria-label="Back to top" className="grid h-11 w-11 place-items-center bg-neutral-800/80 text-white shadow-lg transition hover:bg-black">
          <UpIcon />
        </a>
      )}
      <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
        className="grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-105">
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
