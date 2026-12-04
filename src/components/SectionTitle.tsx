export default function SectionTitle({ children, light = false, sub }: { children: React.ReactNode; light?: boolean; sub?: string }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <h2 className={`title-bar font-serif text-3xl uppercase tracking-wide md:text-[34px] ${light ? "text-white" : "text-ink"}`}>{children}</h2>
      {sub && <p className={`mt-6 text-lg leading-relaxed ${light ? "text-white/75" : "text-neutral-600"}`}>{sub}</p>}
    </div>
  );
}
