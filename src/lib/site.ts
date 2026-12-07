// DEMO CONTENT — phone, email and figures are placeholders.
// Replace them here once the client shares the real details.

export const company = {
  name: "Khan & Sons",
  legal: "Khan & Sons",
  tagline: "Bulk Buyers & Importers of Used Clothing, Footwear & Recyclables",
  intro:
    "Khan & Sons buys full container loads directly from suppliers and has been a reliable import partner since 2012.",
  phone: "+92 300 1234567",
  phoneHref: "tel:+923001234567",
  whatsapp: "923001234567",
  email: "info@khanandsons.com",
  hours: "9:00 AM – 7:00 PM (Mon – Sat)",
  since: 2012,
  year: 2026,
  social: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
  },
  credit: {
    name: "Future Vision Enterprises (SMC-Pvt) Ltd",
    url: "https://saconsultancy.pk/futurevision/",
  },
};

export function whatsappLink(message?: string) {
  const text = message ?? `Hello ${company.name}, I have a load available and would like to make you an offer.`;
  return `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const nav = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#loading", label: "Loading" },
  { href: "#products", label: "What We Buy" },
  { href: "#more-items", label: "More Items" },
  { href: "#scrap", label: "Scrap Items" },
  { href: "#contact", label: "Contact Us" },
];

export const about = {
  image: "/images/about.jpg",
  paragraphs: [
    "Khan & Sons is an established importer of used clothing, footwear, accessories, toys and recyclable materials. Since 2012 we have been buying full container loads directly from graders, collectors and recycling companies, and we are always looking to build long-term relationships with reliable suppliers.",
    "Suppliers choose Khan & Sons because we are clear about what we need, we buy on a regular basis and we pay on time. Tell us what you have available — grade, quantity and packing — and our team will come back to you quickly with an offer.",
  ],
  facts: [
    { value: "Since 2012", label: "In the trade" },
    { value: "40ft HC", label: "Full container loads" },
    { value: "Regular", label: "Monthly purchasing" },
    { value: "On Time", label: "Reliable payment" },
  ],
};

export const loading = {
  intro:
    "Khan & Sons imports full loads in 40ft high-cube containers and 53ft trailers. We accept goods packed in compressed bales, gaylords or capsacks.",
  photos: [
    { src: "/images/loading-1.jpg", alt: "Forklift loading a 40ft shipping container" },
    { src: "/images/loading-2.jpg", alt: "Palletised goods being loaded into a container at the warehouse" },
    { src: "/images/loading-3.jpg", alt: "Compressed bales of used clothing ready for shipment" },
    { src: "/images/loading-4.jpg", alt: "Container terminal at the port" },
    { src: "/images/loading-5.jpg", alt: "Container vessel carrying an import load" },
  ],
};

export type Product = {
  id: string;
  title: string;
  image: string;
  text: string;
  specs: { label: string; value: string }[];
};

export const products: Product[] = [
  {
    id: "mixed-rags",
    title: "Mixed Rags",
    image: "/images/mixed-rags.jpg",
    text:
      "We buy unsorted used clothing from charity, thrift and collection organisations — a full mix of men's, women's and children's garments for all seasons.",
    specs: [
      { label: "Packing", value: "Bales · Gaylords · Capsacks" },
      { label: "Load", value: "40,000 – 43,000 lbs per container" },
    ],
  },
  {
    id: "credential",
    title: "Credential Clothing",
    image: "/images/credential.jpg",
    text:
      "We buy untouched, original credential loads packed straight from collection points with no prior sorting, including garments, footwear and accessories.",
    specs: [
      { label: "Grade", value: "Untouched original" },
      { label: "Load", value: "40,000 – 43,000 lbs per container" },
    ],
  },
  {
    id: "premium-shoes",
    title: "Premium Used Shoes",
    image: "/images/premium-shoes.jpg",
    text:
      "We buy Grade A and Grade B mixed footwear — sports, casual, formal, ladies' and children's shoes — with pairs kept together.",
    specs: [
      { label: "Grade", value: "A & B mixed" },
      { label: "Packing", value: "Gaylords · Capsacks" },
    ],
  },
  {
    id: "single-paired-shoes",
    title: "Single & Paired Shoes",
    image: "/images/single-shoes.jpg",
    text:
      "We buy mixed single and paired shoes from charity stores and private collections, on a regular monthly basis.",
    specs: [
      { label: "Buying", value: "Regular monthly loads" },
      { label: "Packing", value: "Gaylords · Capsacks" },
    ],
  },
  {
    id: "accessories",
    title: "Used Accessories",
    image: "/images/accessories.jpg",
    text:
      "We buy mixed loads of handbags, purses, belts and wallets — as a dedicated load or combined with footwear and other items.",
    specs: [
      { label: "Contents", value: "Bags · Purses · Belts · Wallets" },
      { label: "Packing", value: "Gaylords · Boxes" },
    ],
  },
];

export const moreItems = [
  {
    title: "Used Hard Toys",
    image: "/images/hard-toys.jpg",
    text: "Plastic toys, vehicles, figures and games — bought by container or trailer load.",
  },
  {
    title: "Used Soft Toys",
    image: "/images/soft-toys.jpg",
    text: "Unsorted plush and stuffed toys, packed in gaylords or capsacks.",
  },
  {
    title: "Bric-a-Brac",
    image: "/images/bric-a-brac.jpg",
    text: "Household items, crockery, glassware and décor in 40ft container or 53ft trailer loads.",
  },
];

export const scrapItems = [
  {
    title: "HDPE Drum Regrind",
    image: "/images/hdpe.jpg",
    text: "Baled or ground HDPE from drums and bottles, bought in bulk for re-processing.",
  },
  {
    title: "LDPE Film Scrap",
    image: "/images/ldpe.jpg",
    text: "Baled post-industrial LDPE film, clean and sorted.",
  },
  {
    title: "EVA Film Roll Scrap",
    image: "/images/eva.jpg",
    text: "EVA film rolls, off-cuts and granules, bought in bulk.",
  },
];
