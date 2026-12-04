"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";
import { CloseIcon, MenuIcon, PhoneIcon } from "./Icons";
import { company, nav } from "@/lib/site";

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${solid || open ? "bg-black/95 shadow-lg" : "bg-gradient-to-b from-black/60 to-transparent"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
        <Logo />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-[15px] font-semibold uppercase tracking-wider text-white/85 transition hover:text-white">
              {n.label}
            </a>
          ))}
          <a href={company.phoneHref} className="flex items-center gap-2 border border-white/70 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white hover:text-black">
            <PhoneIcon className="h-4 w-4" /> {company.phone}
          </a>
        </nav>
        <button type="button" onClick={() => setOpen((v) => !v)} className="p-2 text-white lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <CloseIcon className="h-7 w-7" /> : <MenuIcon className="h-7 w-7" />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-white/10 px-5 pb-6 lg:hidden" aria-label="Mobile">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block border-b border-white/10 py-3.5 text-base font-semibold uppercase tracking-wider text-white">
              {n.label}
            </a>
          ))}
          <a href={company.phoneHref} className="mt-5 flex items-center justify-center gap-2 bg-white py-3 font-semibold text-black">
            <PhoneIcon className="h-4 w-4" /> Call {company.phone}
          </a>
        </nav>
      )}
    </header>
  );
}
