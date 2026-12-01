import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/site";
import { ArrowIcon } from "./Icons";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/70 hover:ring-brand-200"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image src={product.image} alt={product.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-500 group-hover:scale-105" />
        <span className="urdu absolute right-3 top-3 rounded-full bg-white/90 px-3 text-sm font-semibold text-brand-800 backdrop-blur" lang="ur">{product.urdu}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-ink">{product.name}</h3>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">{product.short}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {product.packing.slice(0, 2).map((p) => (
            <span key={p} className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">{p}</span>
          ))}
        </div>
        <span className="mt-4 flex items-center gap-1.5 text-sm font-bold text-brand-700">
          Details Dekhein <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
