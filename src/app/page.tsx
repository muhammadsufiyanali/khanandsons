import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import ProductCard from "@/components/ProductCard";
import SectionTitle from "@/components/SectionTitle";
import {
  ArrowIcon, BoxIcon, CheckIcon, ShieldIcon, ShipIcon, StarIcon, TagIcon, TruckIcon, WhatsAppIcon,
} from "@/components/Icons";
import { arrivals, cities, company, products, stats, steps, testimonials, whatsappLink } from "@/lib/site";

const features = [
  { icon: ShipIcon, title: "USA se Direct Import", text: "Koi beech ka aadmi nahi — hum khud America se container mangwate hain." },
  { icon: ShieldIcon, title: "Jo Dikhayein Wahi Dein", text: "Maal ki asli photos/videos, aur godown visit ki poori azadi." },
  { icon: TagIcon, title: "Munasib Wholesale Rate", text: "Direct import ki wajah se market se behtar aur seedha rate." },
  { icon: TruckIcon, title: "Poore Pakistan mein Delivery", text: "Karachi se Peshawar tak — goods transport ke zariye supply." },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white">
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl" />
        <div className="absolute -right-20 top-40 h-80 w-80 rounded-full bg-accent-100/70 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-16 pt-12 lg:grid-cols-2 lg:pb-24 lg:pt-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-brand-700 shadow-sm ring-1 ring-brand-100">
              <span className="h-2 w-2 animate-pulse rounded-full bg-brand-500" />
              Naya container aa gaya hai — stock available
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              America ka <span className="text-brand-600">Original Maal</span>, Pakistan mein{" "}
              <span className="relative whitespace-nowrap">
                Wholesale Rate
                <svg className="absolute -bottom-2 left-0 w-full text-accent-400" viewBox="0 0 300 12" fill="none" aria-hidden="true">
                  <path d="M2 9c80-7 200-9 296-3" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>{" "}par
            </h1>
            <p className="urdu mt-5 text-2xl text-brand-800" lang="ur">{company.taglineUrdu}</p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-600">
              Used clothing, credential, shoes, accessories, toys aur plastic scrap — {company.name} {company.since} se
              poore Pakistan ke wholesalers ka bharosemand import partner hai.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full bg-brand-600 px-7 py-4 font-bold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-700">
                <WhatsAppIcon /> Aaj ka Rate Poochein
              </a>
              <Link href="/products"
                className="flex items-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-ink ring-1 ring-slate-200 transition hover:ring-brand-300">
                Hamara Maal Dekhein <ArrowIcon className="h-4 w-4" />
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-slate-600">
              {["Godown visit welcome", "Asli photos & videos", "Pakki receipt"].map((t) => (
                <li key={t} className="flex items-center gap-1.5"><CheckIcon className="h-4 w-4 text-brand-600" />{t}</li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3.4] overflow-hidden rounded-[2rem] shadow-2xl shadow-brand-900/15 ring-8 ring-white">
              <Image src="/images/hero-ship.jpg" alt="USA se container ship" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" preload />
            </div>
            <div className="absolute -bottom-6 -left-4 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl ring-1 ring-slate-100 sm:-left-8">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent-100 text-accent-600"><BoxIcon className="h-6 w-6" /></span>
              <div>
                <p className="text-2xl font-extrabold text-ink">500+</p>
                <p className="text-xs font-semibold text-slate-500">Containers Imported</p>
              </div>
            </div>
            <div className="absolute -right-3 -top-5 hidden rounded-2xl bg-white px-4 py-3 shadow-xl ring-1 ring-slate-100 sm:block">
              <div className="flex text-accent-500">{[0, 1, 2, 3, 4].map((i) => <StarIcon key={i} />)}</div>
              <p className="mt-1 text-xs font-semibold text-slate-600">1,200+ khush customers</p>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-slate-200 ring-1 ring-slate-200 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-white px-6 py-8 text-center">
              <p className="text-3xl font-extrabold text-brand-700 md:text-4xl">{s.value}</p>
              <p className="mt-1 text-sm font-medium text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <SectionTitle eyebrow="Hamara Maal" title="Har Qisam ka Used Maal, Ek Hi Jagah" text="Bales, gaylords ya poora container — aap ki zaroorat ke mutabiq." />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 6).map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
        <div className="mt-10 text-center">
          <Link href="/products" className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-bold text-white transition hover:bg-brand-700">
            Saare Products Dekhein <ArrowIcon className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* WHY US */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
          <div className="relative grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
              <Image src="/images/warehouse-1.jpg" alt="Hamara godown" fill sizes="25vw" className="object-cover" />
            </div>
            <div className="mt-10 space-y-4">
              <div className="relative aspect-square overflow-hidden rounded-2xl">
                <Image src="/images/port.jpg" alt="Port par containers" fill sizes="25vw" className="object-cover" />
              </div>
              <div className="rounded-2xl bg-brand-600 p-5 text-white">
                <p className="text-3xl font-extrabold">{company.copyrightYear - company.since}+ saal</p>
                <p className="text-sm text-brand-100">import ka tajurba</p>
              </div>
            </div>
          </div>
          <div>
            <SectionTitle center={false} eyebrow="Kyun Khan & Sons?" title="Bharosa — Hamari Sab Se Bari Daulat" text="Hum sirf maal nahi bechte, rishta banate hain. Isi liye hamare zyada tar customers saalon se hamare saath hain." />
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {features.map((f) => (
                <div key={f.title} className="rounded-2xl bg-white p-5 ring-1 ring-slate-200">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600"><f.icon className="h-6 w-6" /></span>
                  <h3 className="mt-4 font-bold text-ink">{f.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionTitle center={false} eyebrow="Stock Update" title="Naya Maal Aa Gaya Hai" text="Har hafte naye containers — pehle aayein, pehle payein." />
          <Link href="/new-arrivals" className="flex shrink-0 items-center gap-2 font-bold text-brand-700 hover:underline">
            Saari Arrivals <ArrowIcon className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {arrivals.slice(0, 3).map((a) => (
            <div key={a.title} className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200">
              <div className="relative aspect-[16/10]">
                <Image src={a.image} alt={a.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-brand-600 px-3 py-1 text-xs font-bold text-white">{a.status}</span>
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold text-accent-600">{a.date}</p>
                <h3 className="mt-1 font-bold text-ink">{a.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{a.details}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-gradient-to-b from-white to-brand-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow="Order ka Tareeqa" title="5 Aasan Qadam" text="Inquiry se le kar delivery tak — saaf aur seedha process." />
          <ol className="mt-12 grid gap-5 md:grid-cols-5">
            {steps.map((s, i) => (
              <li key={s.title} className="relative rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-accent-500 font-extrabold text-white">{i + 1}</span>
                <h3 className="mt-4 font-bold text-ink">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <SectionTitle eyebrow="Customers ki Raaye" title="Hamare Customers Kya Kehte Hain" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="rounded-2xl bg-white p-7 ring-1 ring-slate-200">
              <div className="flex text-accent-500">{[0, 1, 2, 3, 4].map((i) => <StarIcon key={i} />)}</div>
              <blockquote className="mt-4 leading-relaxed text-slate-700">“{t.text}”</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-100 font-bold text-brand-700">{t.name.charAt(0)}</span>
                <span>
                  <span className="block font-bold text-ink">{t.name}</span>
                  <span className="block text-sm text-slate-500">{t.city}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* CITIES */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="rounded-3xl bg-slate-50 px-6 py-10 text-center ring-1 ring-slate-200">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-accent-600">Hum In Shehron Mein Supply Karte Hain</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            {cities.map((c) => (
              <span key={c} className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 ring-1 ring-slate-200">{c}</span>
            ))}
            <span className="rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white">+ aur bohat se</span>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
