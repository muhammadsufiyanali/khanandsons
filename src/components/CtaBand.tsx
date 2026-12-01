import { company, whatsappLink } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "./Icons";

export default function CtaBand() {
  return (
    <section className="px-4 py-16 sm:px-6">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 px-8 py-12 text-white md:px-14 md:py-14">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent-400/20 blur-2xl" />
        <div className="absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
        <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Aaj ka rate janna hai?</h2>
            <p className="mt-3 max-w-lg text-brand-100">Abhi WhatsApp karein — hum aap ko latest stock, photos aur rates foran bhej denge.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-bold text-brand-700 shadow-lg transition hover:bg-accent-50">
              <WhatsAppIcon /> WhatsApp Karein
            </a>
            <a href={company.phoneHref}
              className="flex items-center gap-2 rounded-full bg-white/10 px-6 py-3.5 font-bold text-white ring-1 ring-white/40 transition hover:bg-white/20">
              <PhoneIcon /> Call Karein
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
