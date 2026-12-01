import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import PageHeader from "@/components/PageHeader";
import { WhatsAppIcon } from "@/components/Icons";
import { arrivals, company, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "New Arrivals — Latest Stock",
  description: "Khan & Sons ke naye containers aur latest stock update.",
};

const statusStyle = {
  Available: "bg-brand-600 text-white",
  Limited: "bg-accent-500 text-white",
  "Booking Open": "bg-sky-600 text-white",
} as const;

export default function NewArrivalsPage() {
  return (
    <>
      <PageHeader crumb="New Arrivals" title="Naya Stock" subtitle="Har hafte naye containers aate hain. Pasand aaye to jaldi booking karein — achha maal jaldi nikal jata hai!" image="/images/port-ship.jpg" />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-8 flex flex-wrap gap-3 text-sm font-semibold">
          {Object.entries(statusStyle).map(([k, cls]) => (
            <span key={k} className={`rounded-full px-3 py-1 ${cls}`}>{k}</span>
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {arrivals.map((a) => (
            <article key={a.title} className="flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200">
              <div className="relative aspect-[16/10]">
                <Image src={a.image} alt={a.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold ${statusStyle[a.status]}`}>{a.status}</span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-semibold text-accent-600">📅 {a.date}</p>
                <h2 className="mt-1 text-lg font-bold text-ink">{a.title}</h2>
                <p className="mt-1 flex-1 text-sm text-slate-600">{a.details}</p>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <Link href={`/products/${a.productSlug}`} className="text-sm font-bold text-brand-700 hover:underline">Product details</Link>
                  <a href={whatsappLink(`Assalam o Alaikum ${company.name}, "${a.title}" (${a.date}) ke bare mein maloomat chahiye.`)}
                    target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2 text-sm font-bold text-white hover:brightness-95">
                    <WhatsAppIcon className="h-4 w-4" /> Book Karein
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
