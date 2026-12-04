import { company, nav } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 md:flex-row md:items-center md:justify-between">
        <div className="text-sm text-neutral-600">
          <p className="font-serif text-lg font-bold text-ink">{company.name}</p>
          <p className="mt-1">Copyright © {company.year} {company.name}. All rights reserved.</p>
          <p className="mt-1">
            Designed &amp; developed by{" "}
            <a href={company.credit.url} target="_blank" rel="noopener" className="font-semibold text-ink underline-offset-2 hover:underline">{company.credit.name}</a>
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-xs font-semibold uppercase tracking-wider text-neutral-600 hover:text-ink">{n.label}</a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
