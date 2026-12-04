import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import FloatingButtons from "@/components/FloatingButtons";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import LoadingGallery from "@/components/Lightbox";
import SectionTitle from "@/components/SectionTitle";
import { ArrowIcon, ClockIcon, FacebookIcon, InstagramIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/Icons";
import { about, company, loading, moreItems, products, scrapItems, whatsappLink } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* HERO */}
        <section id="home" className="relative flex min-h-[640px] items-center overflow-hidden bg-black md:min-h-[100svh]">
          <Image src="/images/hero.jpg" alt="" fill preload sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-black/55 to-black/85" />
          <div className="relative mx-auto flex w-full max-w-7xl justify-end px-5 pt-20">
            <div className="max-w-xl text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-white/75">Est. {company.since} · Karachi, Pakistan</p>
              <h1 className="mt-4 font-serif text-5xl font-bold uppercase leading-tight md:text-6xl">{company.name}</h1>
              <p className="mt-5 font-serif text-xl font-bold uppercase leading-snug md:text-[26px]">{company.tagline}</p>
              <p className="mt-5 text-lg text-white/80">{company.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#contact" className="bg-white px-7 py-3.5 text-sm font-bold uppercase tracking-[0.18em] text-black transition hover:bg-neutral-200">Request a Quote</a>
                <a href="#products" className="border border-white px-7 py-3.5 text-sm font-bold uppercase tracking-[0.18em] text-white transition hover:bg-white hover:text-black">Our Products</a>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="bg-paper py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-5">
            <SectionTitle>About Us</SectionTitle>
            <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
              <div className="relative aspect-[4/3] overflow-hidden bg-neutral-200 shadow-xl">
                <Image src={about.image} alt="Bales of used clothing in the Khan & Sons warehouse" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
              </div>
              <div className="space-y-5 text-[17px] leading-relaxed text-neutral-700">
                {about.paragraphs.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              </div>
            </div>
            <dl className="mt-14 grid grid-cols-2 border border-neutral-300 bg-white md:grid-cols-4">
              {about.facts.map((f, i) => (
                <div key={f.label} className={`px-5 py-7 text-center ${i > 0 ? "border-neutral-300 md:border-l" : ""} ${i % 2 === 1 ? "border-l" : ""} ${i > 1 ? "border-t md:border-t-0" : ""}`}>
                  <dt className="font-serif text-2xl font-bold text-ink">{f.value}</dt>
                  <dd className="mt-1 text-sm uppercase tracking-wider text-neutral-500">{f.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* LOADING */}
        <section id="loading" className="bg-white py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-5">
            <SectionTitle sub={loading.intro}>Loading in Containers &amp; Trailers</SectionTitle>
            <LoadingGallery photos={loading.photos} />
          </div>
        </section>

        {/* PRODUCTS */}
        <section id="products" className="bg-black py-20 text-white md:py-24">
          <div className="mx-auto max-w-6xl px-5">
            <SectionTitle light sub="Every load is sourced from the United States and checked for grade and weight before dispatch.">Our Products</SectionTitle>
            <div className="space-y-16 md:space-y-20">
              {products.map((p, i) => (
                <article key={p.id} id={p.id} className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
                  <div className={`relative aspect-[4/3] overflow-hidden bg-neutral-900 ${i % 2 === 1 ? "md:order-2" : ""}`}>
                    <Image src={p.image} alt={p.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                  </div>
                  <div>
                    <h3 className="title-bar title-bar-left font-serif text-3xl font-bold uppercase">{p.title}</h3>
                    <p className="mt-6 leading-relaxed text-white/80">{p.text}</p>
                    <dl className="mt-6 space-y-2 border-t border-white/15 pt-5 text-[15px]">
                      {p.specs.map((s) => (
                        <div key={s.label} className="flex gap-3">
                          <dt className="w-24 shrink-0 font-semibold uppercase tracking-wider text-white/55">{s.label}</dt>
                          <dd className="text-white/90">{s.value}</dd>
                        </div>
                      ))}
                    </dl>
                    <a href={whatsappLink(`Hello ${company.name}, please share the current price and availability of ${p.title}.`)} target="_blank" rel="noopener noreferrer"
                      className="mt-7 inline-flex items-center gap-2 border border-white px-6 py-3 text-sm font-bold uppercase tracking-[0.18em] transition hover:bg-white hover:text-black">
                      Enquire Now <ArrowIcon className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* MORE ITEMS */}
        <section id="more-items" className="bg-white py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-5">
            <SectionTitle>More Items</SectionTitle>
            <div className="grid gap-8 md:grid-cols-3">
              {moreItems.map((m) => (
                <article key={m.title} className="group">
                  <div className="relative aspect-[4/3] overflow-hidden bg-neutral-200">
                    <Image src={m.image} alt={m.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-bold uppercase">{m.title}</h3>
                  <p className="mt-2 leading-relaxed text-neutral-600">{m.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SCRAP */}
        <section id="scrap" className="bg-paper py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-5">
            <SectionTitle sub="Industrial plastic scrap for recycling and re-processing plants.">Scrap Items</SectionTitle>
            <div className="grid gap-8 md:grid-cols-3">
              {scrapItems.map((s) => (
                <article key={s.title} className="bg-white shadow-sm">
                  <div className="relative aspect-[16/10] overflow-hidden bg-neutral-200">
                    <Image src={s.image} alt={s.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold uppercase tracking-wide">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-neutral-600">{s.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="bg-white py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-5">
            <SectionTitle sub="For prices, availability or a warehouse visit, call us or send an enquiry below.">Contact Us</SectionTitle>
            <div className="grid gap-12 md:grid-cols-2">
              <div className="flex flex-col items-center text-center">
                <ul className="space-y-4 text-[17px] text-neutral-700">
                  <li className="flex items-start justify-center gap-3"><PinIcon className="mt-1 h-5 w-5 shrink-0" />{company.address}</li>
                  <li><a href={company.phoneHref} className="flex items-center justify-center gap-3 hover:text-ink"><PhoneIcon className="h-5 w-5" />{company.phone}</a></li>
                  <li><a href={`mailto:${company.email}`} className="flex items-center justify-center gap-3 hover:text-ink"><MailIcon className="h-5 w-5" />{company.email}</a></li>
                  <li className="flex items-center justify-center gap-3"><ClockIcon className="h-5 w-5" />{company.hours}</li>
                </ul>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 bg-[#25D366] px-6 py-3 text-sm font-bold uppercase tracking-[0.15em] text-white transition hover:brightness-95">
                  <WhatsAppIcon /> Chat on WhatsApp
                </a>
                <div className="mt-8 flex gap-5">
                  <a href={company.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-ink hover:opacity-70"><FacebookIcon className="h-6 w-6" /></a>
                  <a href={company.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-ink hover:opacity-70"><InstagramIcon className="h-6 w-6" /></a>
                </div>
              </div>
              <ContactForm />
            </div>
            <div className="mt-14 h-80 overflow-hidden border border-neutral-200 bg-neutral-100">
              <iframe title="Khan & Sons location" src={`https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&output=embed`}
                className="h-full w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}
