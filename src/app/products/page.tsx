import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/site";

export const metadata: Metadata = {
  title: "Products — Used Clothing, Shoes, Toys & Scrap",
  description: "Mixed rags, credential, premium shoes, accessories, toys, bric-a-brac aur plastic scrap — wholesale rates par.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader crumb="Products" title="Hamara Maal" subtitle="America se aane wala har qisam ka used maal — bales, gaylords ya poore container mein." image="/images/clothes-rack.jpg" />
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
