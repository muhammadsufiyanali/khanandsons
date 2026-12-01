import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import PageHeader from "@/components/PageHeader";
import SectionTitle from "@/components/SectionTitle";
import { CheckIcon } from "@/components/Icons";
import { cities, faqs, steps } from "@/lib/site";

export const metadata: Metadata = {
  title: "How We Work — Order ka Tareeqa",
  description: "Inquiry se delivery tak — Khan & Sons se order karne ka aasan tareeqa, minimum order aur delivery cities.",
};

const terms = [
  { k: "Minimum Order", v: "10 bales ya 1 poora container" },
  { k: "Booking", v: "Advance amount ke saath confirm" },
  { k: "Payment", v: "Bank transfer / Cash" },
  { k: "Delivery", v: "Godown pickup ya goods transport" },
  { k: "Godown Visit", v: "Mon–Sat, 9 AM – 7 PM" },
  { k: "Receipt", v: "Har deal ki pakki receipt" },
];

export default function HowWeWorkPage() {
  return (
    <>
      <PageHeader crumb="How We Work" title="Order Kaise Karein?" subtitle="Inquiry se delivery tak — sirf 5 aasan qadam." image="/images/truck.jpg" />

      <section className="mx-auto max-w-5xl px-6 py-20">
        <ol className="space-y-6">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-6 rounded-2xl bg-white p-6 ring-1 ring-slate-200 md:p-8">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-2xl font-extrabold text-white">{i + 1}</span>
              <div>
                <h2 className="text-xl font-bold text-ink">{s.title}</h2>
                <p className="mt-2 leading-relaxed text-slate-600">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow="Zaroori Maloomat" title="Order ki Sharait" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {terms.map((t) => (
              <div key={t.k} className="flex items-start gap-3 rounded-2xl bg-white p-5 ring-1 ring-slate-200">
                <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                <div>
                  <p className="text-sm font-bold uppercase tracking-wider text-slate-500">{t.k}</p>
                  <p className="mt-1 font-semibold text-ink">{t.v}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <h3 className="text-xl font-bold text-ink">Delivery in Shehron Mein</h3>
            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              {cities.map((c) => (
                <span key={c} className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 ring-1 ring-slate-200">📍 {c}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20">
        <SectionTitle eyebrow="FAQs" title="Aksar Poochay Jane Wale Sawal" />
        <div className="mt-10 space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl bg-white p-5 ring-1 ring-slate-200 open:ring-brand-300">
              <summary className="flex cursor-pointer list-none items-center justify-between font-bold text-ink">
                {f.q}
                <span className="ml-4 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
