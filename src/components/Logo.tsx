export default function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <a href="#home" className="flex items-center gap-3" aria-label="Khan & Sons — back to top">
      <span className={`flex h-12 w-14 shrink-0 items-center justify-center whitespace-nowrap border-2 font-serif text-base font-bold ${dark ? "border-ink text-ink" : "border-white text-white"}`}>
        K<span className="text-[0.8em]">&amp;</span>S
      </span>
      <span className={`leading-tight ${dark ? "text-ink" : "text-white"}`}>
        <span className="block font-serif text-xl font-bold tracking-wide">KHAN &amp; SONS</span>
        <span className="block text-[11px] font-semibold uppercase tracking-[0.3em] opacity-80">Importers · Wholesalers</span>
      </span>
    </a>
  );
}
