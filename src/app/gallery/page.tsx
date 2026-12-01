import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import GalleryGrid from "@/components/GalleryGrid";
import PageHeader from "@/components/PageHeader";
import { gallery } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Khan & Sons ke containers, godown aur maal ki tasveerein.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader crumb="Gallery" title="Hamari Gallery" subtitle="Containers, godown aur maal — apni aankhon se dekhein." image="/images/warehouse-1.jpg" />
      <section className="mx-auto max-w-7xl px-6 py-16">
        <GalleryGrid items={gallery} />
      </section>
      <CtaBand />
    </>
  );
}
