// DEMO CONTENT — phone, email, address and figures are placeholders.
// Replace them here once the client shares the real details.

export const company = {
  name: "Khan & Sons",
  legal: "Khan & Sons",
  tagline: "Importers & Wholesalers of Premium Used Clothing, Footwear & Recyclables",
  intro:
    "Sourcing directly from the United States and supplying traders across Pakistan since 2012.",
  phone: "+92 300 1234567",
  phoneHref: "tel:+923001234567",
  whatsapp: "923001234567",
  email: "info@khanandsons.pk",
  address: "Plot 12, Sher Shah Industrial Area, Karachi, Pakistan",
  hours: "9:00 AM – 7:00 PM (Mon – Sat)",
  mapQuery: "Sher Shah Industrial Area, Karachi",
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
  const text = message ?? `Hello ${company.name}, I would like to know your current stock and prices.`;
  return `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const nav = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#loading", label: "Loading" },
  { href: "#products", label: "Products" },
  { href: "#more-items", label: "More Items" },
  { href: "#scrap", label: "Scrap Items" },
  { href: "#contact", label: "Contact Us" },
];

export const about = {
  image: "/images/about.jpg",
  paragraphs: [
    "Khan & Sons is a Karachi-based importer and wholesaler of used clothing, footwear, accessories and recyclable materials. We source our goods directly from established suppliers in the United States and deliver them to wholesalers, sorting units and retailers throughout Pakistan.",
    "Every load we handle is checked for grade and weight before it is dispatched, so our customers know exactly what they are buying. Our long-standing relationships with US suppliers allow us to offer consistent quality, dependable volumes and fair, transparent pricing.",
  ],
  facts: [
    { value: "Since 2012", label: "In the trade" },
    { value: "40ft HC", label: "Full container loads" },
    { value: "Nationwide", label: "Delivery across Pakistan" },
    { value: "Direct", label: "Sourcing from the USA" },
  ],
};

export const loading = {
  intro:
    "We ship full loads in 40ft high-cube containers and 53ft trailers. Goods are packed in compressed bales, gaylords or capsacks according to each customer's requirements.",
  photos: [
    { src: "/images/loading-1.jpg", alt: "Forklift loading a 40ft shipping container" },
    { src: "/images/loading-2.jpg", alt: "Palletised goods being loaded into a container at the warehouse" },
    { src: "/images/loading-3.jpg", alt: "Compressed bales of used clothing ready for export" },
    { src: "/images/loading-4.jpg", alt: "Container terminal at the port" },
    { src: "/images/loading-5.jpg", alt: "Container vessel en route to Pakistan" },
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
      "Unsorted used clothing collected from leading charity and thrift organisations in the United States. Each load contains a wide mix of men's, women's and children's garments for all seasons — ideal for sorting units and wholesale traders.",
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
      "Untouched, original donation stock packed straight from collection points, with no prior sorting. Credential loads include garments, footwear and accessories and typically carry a higher share of branded and premium items.",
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
      "Grade A and Grade B mixed footwear, including sports, casual, formal, ladies' and children's shoes. Pairs are kept together so the stock is ready for resale.",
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
      "A cost-effective mix of single and paired shoes sourced from charity stores and private collections. A regular monthly supply makes it a dependable option for sorting and repair businesses.",
    specs: [
      { label: "Supply", value: "Regular monthly loads" },
      { label: "Packing", value: "Gaylords · Capsacks" },
    ],
  },
  {
    id: "accessories",
    title: "Used Accessories",
    image: "/images/accessories.jpg",
    text:
      "Mixed loads of handbags, purses, belts and wallets, often including well-known brands. Available as a dedicated load or combined with footwear and other items.",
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
    text: "Plastic toys, vehicles, figures and games — supplied by container or trailer load.",
  },
  {
    title: "Used Soft Toys",
    image: "/images/soft-toys.jpg",
    text: "Premium unsorted plush and stuffed toys, packed in gaylords or capsacks.",
  },
  {
    title: "Bric-a-Brac",
    image: "/images/bric-a-brac.jpg",
    text: "Household items, crockery, glassware and décor for 40ft container and 53ft trailer loads.",
  },
];

export const scrapItems = [
  {
    title: "HDPE Drum Regrind",
    image: "/images/hdpe.jpg",
    text: "Baled and ground HDPE from drums and bottles, suitable for re-processing and moulding.",
  },
  {
    title: "LDPE Film Scrap",
    image: "/images/ldpe.jpg",
    text: "Baled post-industrial LDPE film, sorted and ready for recycling plants.",
  },
  {
    title: "EVA Film Roll Scrap",
    image: "/images/eva.jpg",
    text: "EVA film rolls, off-cuts and granules, supplied in bulk for recycling and manufacturing.",
  },
];
