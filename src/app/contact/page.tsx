import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageHeader from "@/components/PageHeader";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/Icons";
import { company, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Khan & Sons se rabta karein — WhatsApp, phone, email ya godown visit.",
};

export default function ContactPage() {
  const cards = [
    { icon: WhatsAppIcon, k: "WhatsApp", v: company.phone, href: whatsappLink(), ext: true },
    { icon: PhoneIcon, k: "Call Karein", v: company.phone, href: company.phoneHref },
    { icon: MailIcon, k: "Email", v: company.email, href: `mailto:${company.email}` },
    { icon: ClockIcon, k: "Timing", v: company.hours },
  ];

  return (
    <>
      <PageHeader crumb="Contact" title="Rabta Karein" subtitle="Rate, stock ya godown visit — hum aap ki madad ke liye hazir hain." image="/images/handshake.jpg" />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => {
            const body = (
              <>
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600"><c.icon className="h-6 w-6" /></span>
                <p className="mt-4 text-sm font-bold uppercase tracking-wider text-slate-500">{c.k}</p>
                <p className="mt-1 font-semibold text-ink">{c.v}</p>
              </>
            );
            return c.href ? (
              <a key={c.k} href={c.href} {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="rounded-2xl bg-white p-6 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-lg hover:ring-brand-200">{body}</a>
            ) : (
              <div key={c.k} className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">{body}</div>
            );
          })}
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-5">
          <div className="rounded-3xl bg-white p-7 ring-1 ring-slate-200 md:p-10 lg:col-span-3">
            <h2 className="text-2xl font-extrabold text-ink">Inquiry Bhejein</h2>
            <p className="mt-2 text-slate-600">Form bharein — aap ka message seedha hamare WhatsApp par aa jayega.</p>
            <div className="mt-8"><ContactForm /></div>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-2">
            <div className="rounded-3xl bg-brand-50 p-7 ring-1 ring-brand-100">
              <h2 className="flex items-center gap-2 text-lg font-extrabold text-ink"><PinIcon className="h-5 w-5 text-brand-600" /> Hamara Godown</h2>
              <p className="mt-2 text-slate-700">{company.address}</p>
              <p className="mt-1 text-sm text-slate-500">Aane se pehle call zaroor karein.</p>
            </div>
            <div className="min-h-80 flex-1 overflow-hidden rounded-3xl ring-1 ring-slate-200">
              <iframe
                title="Khan & Sons location"
                src={`https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&output=embed`}
                className="h-full min-h-80 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
