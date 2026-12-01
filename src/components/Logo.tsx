import Link from "next/link";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Khan & Sons — Home">
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-md shadow-brand-700/30">
        <span className="text-[15px] font-extrabold tracking-tight">K<span className="text-accent-400">&amp;</span>S</span>
      </span>
      <span className="leading-tight">
        <span className={`block text-lg font-extrabold tracking-tight ${light ? "text-white" : "text-ink"}`}>
          Khan <span className="text-accent-500">&amp;</span> Sons
        </span>
        <span className={`block text-[10.5px] font-semibold uppercase tracking-[0.18em] ${light ? "text-brand-200" : "text-brand-700"}`}>
          Importers · Wholesalers
        </span>
      </span>
    </Link>
  );
}
