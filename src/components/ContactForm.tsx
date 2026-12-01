"use client";

import { useState } from "react";
import { products, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const msg = [
      "Assalam o Alaikum Khan & Sons,",
      `Naam: ${f.get("name")}`,
      `Shehar: ${f.get("city")}`,
      `Phone: ${f.get("phone")}`,
      `Maal: ${f.get("product")}`,
      `Quantity: ${f.get("qty") || "-"}`,
      `Message: ${f.get("message") || "-"}`,
    ].join("\n");
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  const input = "mt-1.5 w-full rounded-xl border-0 bg-slate-50 px-4 py-3 text-ink ring-1 ring-slate-200 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500";

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <label className="text-sm font-semibold text-slate-700">Aap ka Naam *
        <input name="name" required className={input} placeholder="Muhammad Ali" />
      </label>
      <label className="text-sm font-semibold text-slate-700">Phone / WhatsApp *
        <input name="phone" type="tel" required className={input} placeholder="03XX XXXXXXX" />
      </label>
      <label className="text-sm font-semibold text-slate-700">Shehar *
        <input name="city" required className={input} placeholder="Lahore" />
      </label>
      <label className="text-sm font-semibold text-slate-700">Kaunsa Maal?
        <select name="product" className={input} defaultValue={products[0].name}>
          {products.map((p) => <option key={p.slug}>{p.name}</option>)}
          <option>Other / Mix</option>
        </select>
      </label>
      <label className="text-sm font-semibold text-slate-700 sm:col-span-2">Quantity (bales / container)
        <input name="qty" className={input} placeholder="Maslan: 20 bales ya 1 container" />
      </label>
      <label className="text-sm font-semibold text-slate-700 sm:col-span-2">Message
        <textarea name="message" rows={4} className={input} placeholder="Apni zaroorat tafseel se likhein..." />
      </label>
      <div className="sm:col-span-2">
        <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-7 py-4 font-bold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-700 sm:w-auto">
          <WhatsAppIcon /> WhatsApp par Bhejein
        </button>
        {sent && <p className="mt-3 text-sm font-semibold text-brand-700" role="status">Shukriya! WhatsApp khul gaya hai — message send kar dein, hum jald jawab denge.</p>}
      </div>
    </form>
  );
}
