"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "./Logo";
import { company, nav, whatsappLink } from "@/lib/site";
import { CloseIcon, MailIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40">
      <div className="hidden bg-brand-800 text-brand-50 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs">
          <p className="font-medium">🇺🇸 → 🇵🇰 &nbsp;USA se direct import · Poore Pakistan mein supply</p>
          <div className="flex items-center gap-5">
            <a href={company.phoneHref} className="flex items-center gap-1.5 hover:text-white"><PhoneIcon className="h-3.5 w-3.5" />{company.phone}</a>
            <a href={`mailto:${company.email}`} className="flex items-center gap-1.5 hover:text-white"><MailIcon className="h-3.5 w-3.5" />{company.email}</a>
          </div>
        </div>
      </div>

      <div className="border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <Logo />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                  isActive(item.href) ? "bg-brand-50 text-brand-700" : "text-slate-600 hover:text-brand-700"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-brand-600 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-brand-600/25 transition hover:bg-brand-700 sm:flex"
            >
              <WhatsAppIcon className="h-4 w-4" /> Rate Poochein
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 text-slate-700 lg:hidden"
              aria-label={open ? "Menu band karein" : "Menu kholein"}
              aria-expanded={open}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="border-t border-slate-100 bg-white px-4 pb-5 pt-2 lg:hidden" aria-label="Mobile">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block rounded-lg px-3 py-3 text-base font-semibold ${
                  isActive(item.href) ? "bg-brand-50 text-brand-700" : "text-slate-700"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-center justify-center gap-2 rounded-full bg-brand-600 px-4 py-3 font-bold text-white"
            >
              <WhatsAppIcon /> WhatsApp par Rate Poochein
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
