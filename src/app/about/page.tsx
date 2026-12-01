import type { Metadata } from "next";
import Image from "next/image";
import CtaBand from "@/components/CtaBand";
import PageHeader from "@/components/PageHeader";
import SectionTitle from "@/components/SectionTitle";
import { ShieldIcon, ShipIcon, StarIcon, TruckIcon } from "@/components/Icons";
import { company, stats } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "Khan & Sons ki kahani — USA se used clothing ke bharosemand importers.",
};

const timeline = [
  { year: "2012", text: "Karachi mein chhote se godown se kaam ka aaghaz." },
  { year: "2015", text: "USA ke suppliers se direct import shuru — pehla apna container." },
  { year: "2019", text: "Naya bara godown, aur Punjab & KPK mein supply network." },
  { year: "2023", text: "Shoes, toys aur plastic scrap ki nayi categories shamil." },
  { year: "2026", text: "500+ containers aur 1,200+ customers ka safar jaari hai." },
];

const values = [
  { icon: ShieldIcon, title: "Imaandari", text: "Jo maal dikhaya, wahi diya — har deal saaf aur shaffaf." },
  { icon: StarIcon, title: "Quality", text: "Sirf bharosemand USA suppliers se maal — koi samjhauta nahi." },
  { icon: ShipIcon, title: "Direct Import", text: "Beech ke aadmi khatam, is liye rate behtar." },
  { icon: TruckIcon, title: "Waqt ki Pabandi", text: "Delivery ka waada — waqt par poora." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader crumb="About Us" title="Hamari Kahani" subtitle={`${company.since} se Pakistan ke wholesalers ka bharosemand import partner.`} image="/images/warehouse-2.jpg" />

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2">
        <div>
          <SectionTitle center={false} eyebrow="Khan & Sons" title="Ek Khandani Karobar, Ek Pakka Waada" />
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-600">
            <p>
              {company.name} ki bunyaad {company.since} mein rakhi gayi. Maqsad saaf tha — Pakistan ke dukaandaron aur wholesalers tak
              America ka original, achhi quality ka used maal munasib rate par pohanchana.
            </p>
            <p>
              Aaj hum USA ke bade suppliers se direct kaam karte hain aur har mahine kai containers import karte hain — used
              clothing, credential, shoes, accessories, toys, bric-a-brac aur plastic scrap.
            </p>
            <p>
              Hamara godown Karachi mein hai jahan se poore Pakistan mein supply hoti hai. Customers ko hamesha godown aa kar maal
              dekhne ki dawat hai — kyunki hamein apne maal par bharosa hai.
            </p>
          </div>
          <p className="urdu mt-6 text-2xl text-brand-800" lang="ur">{company.taglineUrdu}</p>
        </div>
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-xl">
            <Image src="/images/warehouse-3.jpg" alt="Khan & Sons godown" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-6 -left-6 rounded-2xl bg-accent-500 p-6 text-white shadow-xl">
            <p className="text-4xl font-extrabold">{company.copyrightYear - company.since}+</p>
            <p className="text-sm font-semibold">Saal ka Tajurba</p>
          </div>
        </div>
      </section>

      <section className="bg-brand-700 py-14 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 text-center md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-4xl font-extrabold">{s.value}</p>
              <p className="mt-1 text-sm text-brand-100">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <SectionTitle eyebrow="Hamari Aqdaar" title="Hum Kis Cheez Par Yaqeen Rakhte Hain" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.title} className="rounded-2xl bg-white p-6 text-center ring-1 ring-slate-200">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-600"><v.icon className="h-7 w-7" /></span>
              <h3 className="mt-4 text-lg font-bold text-ink">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-3xl px-6">
          <SectionTitle eyebrow="Hamara Safar" title="Saal ba Saal" />
          <ol className="relative mt-12 border-l-2 border-brand-200 pl-8">
            {timeline.map((t) => (
              <li key={t.year} className="relative mb-10 last:mb-0">
                <span className="absolute -left-[42px] top-0.5 grid h-5 w-5 place-items-center rounded-full bg-brand-600 ring-4 ring-brand-100" />
                <p className="text-sm font-extrabold text-accent-600">{t.year}</p>
                <p className="mt-1 text-lg text-slate-700">{t.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid items-center gap-10 rounded-3xl bg-white p-8 ring-1 ring-slate-200 md:grid-cols-[220px_1fr] md:p-12">
          <div className="mx-auto grid h-48 w-48 place-items-center rounded-full bg-gradient-to-br from-brand-100 to-accent-100 text-6xl font-extrabold text-brand-700">K</div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-accent-600">Owner ka Paigham</p>
            <blockquote className="mt-3 text-xl leading-relaxed text-slate-700">
              “Hamare liye har customer ek rishta hai. Hum chahte hain ke jo bhi hum se ek dafa maal le, woh baar baar wapas aaye —
              aur yeh sirf achhe maal aur imaandari se mumkin hai.”
            </blockquote>
            <p className="mt-4 font-bold text-ink">Haji Abdul Rehman Khan</p>
            <p className="text-sm text-slate-500">Founder &amp; CEO, {company.name}</p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
