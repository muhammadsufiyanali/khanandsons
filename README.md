# Khan & Sons — Demo Website

Next.js + Tailwind CSS par bani demo website (bright theme), Khan & Sons ke liye — USA se used clothing, shoes, toys aur scrap ke importers.

> ⚠️ **Demo content:** Phone number, email, pata, stats, testimonials, owner ka naam aur stock arrivals sab **sample** hain. Tasveerein [Unsplash](https://unsplash.com) se (free license) placeholder ke taur par hain.

## Pages
- `/` Home — hero, stats, products, why us, new arrivals, order process, testimonials, cities
- `/products` aur `/products/[slug]` — 9 categories, har ek ki detail + WhatsApp "rate poochein"
- `/new-arrivals` — stock update
- `/about` — kahani, values, timeline, owner ka paigham
- `/how-we-work` — 5 steps, order ki sharait, delivery cities, FAQs
- `/gallery` — filter + lightbox
- `/contact` — contact cards, inquiry form (WhatsApp par jata hai), Google Map

## Asli content kaise daalein
Saara text aur data ek hi file mein hai: **`src/lib/site.ts`**
- `company` — naam, phone, WhatsApp, email, pata, timing, social links
- `products`, `arrivals`, `stats`, `testimonials`, `faqs`, `gallery`
- Tasveerein `public/images/` mein replace karein (same naam rakhein ya `site.ts` mein path badlein)
- Footer mein "Your Agency" apni company ke naam/link se badlein: `src/components/Footer.tsx`

## Chalana
```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Vercel par deploy
GitHub repo ko Vercel par import karein — koi setting badalne ki zaroorat nahi (framework: Next.js auto-detect).
