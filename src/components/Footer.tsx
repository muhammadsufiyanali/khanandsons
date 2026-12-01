import Link from "next/link";
import Logo from "./Logo";
import { company, nav, products } from "@/lib/site";
import { ClockIcon, FacebookIcon, InstagramIcon, MailIcon, PhoneIcon, PinIcon, YoutubeIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="mt-auto bg-slate-50 border-t border-slate-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-slate-600">{company.description}</p>
          <div className="mt-5 flex gap-2">
            {[
              { href: company.social.facebook, icon: <FacebookIcon />, label: "Facebook" },
              { href: company.social.instagram, icon: <InstagramIcon />, label: "Instagram" },
              { href: company.social.youtube, icon: <YoutubeIcon />, label: "YouTube" },
            ].map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                className="grid h-10 w-10 place-items-center rounded-full bg-white text-slate-600 ring-1 ring-slate-200 transition hover:bg-brand-600 hover:text-white hover:ring-brand-600">
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-ink">Quick Links</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href} className="text-slate-600 hover:text-brand-700">{n.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-ink">Hamara Maal</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {products.slice(0, 7).map((p) => (
              <li key={p.slug}><Link href={`/products/${p.slug}`} className="text-slate-600 hover:text-brand-700">{p.name}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-ink">Rabta Karein</h3>
          <ul className="mt-4 space-y-3.5 text-sm text-slate-600">
            <li className="flex gap-3"><PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />{company.address}</li>
            <li><a href={company.phoneHref} className="flex gap-3 hover:text-brand-700"><PhoneIcon className="h-5 w-5 shrink-0 text-brand-600" />{company.phone}</a></li>
            <li><a href={`mailto:${company.email}`} className="flex gap-3 hover:text-brand-700"><MailIcon className="h-5 w-5 shrink-0 text-brand-600" />{company.email}</a></li>
            <li className="flex gap-3"><ClockIcon className="h-5 w-5 shrink-0 text-brand-600" />{company.hours}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-5 text-xs text-slate-500 sm:flex-row">
          <p>© {company.copyrightYear} {company.name}. All rights reserved.</p>
          <p>Designed &amp; Developed by <a href="https://saconsultancy.pk/futurevision/" target="_blank" rel="noopener" className="font-semibold text-brand-700 hover:underline">Future Vision Enterprises (SMC-Pvt) Ltd</a></p>
        </div>
      </div>
    </footer>
  );
}
