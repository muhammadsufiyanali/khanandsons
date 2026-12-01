import Image from "next/image";
import Link from "next/link";

export default function PageHeader({
  title, subtitle, image, crumb,
}: { title: string; subtitle?: string; image: string; crumb: string }) {
  return (
    <section className="relative overflow-hidden bg-brand-50">
      <div className="absolute inset-y-0 right-0 hidden w-1/2 md:block">
        <Image src={image} alt="" fill sizes="50vw" className="object-cover" preload />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-50 via-brand-50/60 to-transparent" />
      </div>
      <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-20">
        <nav className="text-sm font-medium text-slate-500" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-brand-700">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-brand-700">{crumb}</span>
        </nav>
        <h1 className="mt-3 max-w-xl text-4xl font-extrabold tracking-tight text-ink md:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-xl text-lg text-slate-600">{subtitle}</p>}
      </div>
    </section>
  );
}
