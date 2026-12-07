"use client";

import { useState } from "react";
import { company, whatsappLink } from "@/lib/site";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const msg = [
      `Hello ${company.name},`,
      `Name: ${f.get("name")}`,
      `Phone: ${f.get("phone")}`,
      `Email: ${f.get("email") || "-"}`,
      "",
      `${f.get("message")}`,
    ].join("\n");
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
    setSent(true);
    e.currentTarget.reset();
  }

  const field = "w-full border border-neutral-300 bg-white px-4 py-3 text-[15px] text-ink placeholder:text-neutral-400 focus:border-ink focus:outline-none";

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <label className="sr-only" htmlFor="name">Name</label>
      <input id="name" name="name" required placeholder="Name *" className={field} />
      <label className="sr-only" htmlFor="phone">Phone</label>
      <input id="phone" name="phone" type="tel" required placeholder="Phone *" className={field} />
      <label className="sr-only" htmlFor="email">Email address</label>
      <input id="email" name="email" type="email" placeholder="Email address" className={`${field} sm:col-span-2`} />
      <label className="sr-only" htmlFor="message">Message</label>
      <textarea id="message" name="message" required rows={5} placeholder="Describe the load you can offer — item, grade, quantity and packing *" className={`${field} sm:col-span-2`} />
      <button type="submit" className="bg-ink py-3.5 text-sm font-bold uppercase tracking-[0.2em] text-white transition hover:bg-neutral-700 sm:col-span-2">
        Send Your Offer
      </button>
      {sent && (
        <p role="status" className="text-sm text-neutral-600 sm:col-span-2">
          Thank you. WhatsApp has opened with your offer — please press send and the Khan & Sons team will respond shortly.
        </p>
      )}
    </form>
  );
}
