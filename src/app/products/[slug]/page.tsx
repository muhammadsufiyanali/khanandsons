import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import ProductCard from "@/components/ProductCard";
import { ArrowIcon, BoxIcon, CheckIcon, PhoneIcon, PinIcon, TagIcon, WhatsAppIcon } from "@/components/Icons";
import { company, getProduct, products, whatsappLink } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return { title: `${p.name} — Wholesale`, description: p.short, openGraph: { images: [p.image] } };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  const related = products.filter((x) => x.slug !== p.slug).slice(0, 3);
  const msg = `Assalam o Alaikum ${company.name}, mujhe "${p.name}" ka rate aur details chahiye.`;

  return (
    <>
      <section className="bg-gradient-to-b from-brand-50 to-white">
        <div className="mx-auto max-w-7xl px-6 pt-8">
          <nav className="text-sm font-medium text-slate-500" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-brand-700">Home</Link><span className="mx-2">/</span>
            <Link href="/products" className="hover:text-brand-700">Products</Link><span className="mx-2">/</span>
            <span className="text-brand-700">{p.name}</span>
          </nav>
        </div>
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-10 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl ring-8 ring-white">
            <Image src={p.image} alt={p.name} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" preload />
          </div>
          <div>
            <p className="urdu mb-2 inline-block rounded-full bg-brand-100 px-4 text-lg text-brand-800" lang="ur">{p.urdu}</p>
            <h1 className="text-4xl font-extrabold tracking-tight text-ink md:text-5xl">{p.name}</h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">{p.description}</p>

            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { icon: TagIcon, k: "Grades", v: p.grades.join(" · ") },
                { icon: BoxIcon, k: "Packing", v: p.packing.join(" · ") },
                { icon: ArrowIcon, k: "Load / Weight", v: p.weight },
                { icon: PinIcon, k: "Origin (USA)", v: p.origin },
              ].map((d) => (
                <div key={d.k} className="rounded-2xl bg-white p-4 ring-1 ring-slate-200">
                  <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500"><d.icon className="h-4 w-4 text-brand-600" />{d.k}</dt>
                  <dd className="mt-1.5 font-semibold text-ink">{d.v}</dd>
                </div>
              ))}
            </dl>

            <ul className="mt-6 space-y-2">
              {p.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2 text-slate-700"><CheckIcon className="h-5 w-5 text-brand-600" />{h}</li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={whatsappLink(msg)} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full bg-brand-600 px-7 py-4 font-bold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-700">
                <WhatsAppIcon /> Is Maal ka Rate Poochein
              </a>
              <a href={company.phoneHref} className="flex items-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-ink ring-1 ring-slate-200 hover:ring-brand-300">
                <PhoneIcon /> {company.phone}
              </a>
            </div>
            <p className="mt-4 text-sm text-slate-500">* Rates roz ki market ke mutabiq badalte hain — latest rate ke liye rabta karein.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14">
        <h2 className="text-2xl font-extrabold text-ink">Yeh Bhi Dekhein</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((r) => <ProductCard key={r.slug} product={r} />)}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
