// DEMO CONTENT — sab number, email, pata aur figures sample hain.
// Client se asli info milne par sirf is file ko update karein.

export const company = {
  name: "Khan & Sons",
  tagline: "USA se Direct Import — Used Clothing, Shoes & More",
  taglineUrdu: "امریکہ سے براہِ راست درآمد — اعتماد کا نام",
  description:
    "Khan & Sons Pakistan ke bharosemand importers hain jo America se original used clothing, credential, shoes, accessories, toys aur bric-a-brac ke containers mangwa kar poore Pakistan mein wholesale supply karte hain.",
  phone: "+92 300 1234567",
  phoneHref: "tel:+923001234567",
  whatsapp: "923001234567",
  email: "info@khanandsons.pk",
  address: "Plot 12, Sher Shah Industrial Area, Karachi, Pakistan",
  hours: "Mon – Sat: 9:00 AM – 7:00 PM",
  since: 2012,
  copyrightYear: 2026,
  mapQuery: "Sher Shah, Karachi",
  social: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    youtube: "https://youtube.com/",
  },
};

export function whatsappLink(message?: string) {
  const text = message ?? `Assalam o Alaikum ${company.name}, mujhe maal ke rates chahiye.`;
  return `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const stats = [
  { value: "500+", label: "Containers Imported" },
  { value: "14+", label: "Saal ka Tajurba" },
  { value: "40+", label: "Shehron mein Supply" },
  { value: "1,200+", label: "Khush Customers" },
];

export type Product = {
  slug: string;
  name: string;
  urdu: string;
  image: string;
  short: string;
  description: string;
  grades: string[];
  packing: string[];
  weight: string;
  origin: string;
  highlights: string[];
};

export const products: Product[] = [
  {
    slug: "mixed-rags",
    name: "Mixed Rags",
    urdu: "مکس لنڈا",
    image: "/images/mixed-rags.jpg",
    short: "Goodwill aur bade charity stores se aane wala unsorted mix kapra.",
    description:
      "Hamare Mixed Rags America ki badi charities aur thrift stores se aate hain. Is mein shirts, pants, jackets, ladies aur kids wear — sab kuch mix hota hai. Sorting units aur landa wholesalers ke liye behtareen choice.",
    grades: ["Grade A", "Grade B", "Mix (Original)"],
    packing: ["Bales (45 kg / 100 kg)", "Gaylords", "Capsacks"],
    weight: "40,000 – 43,000 lbs per 40ft HC container",
    origin: "Virginia, Indiana, California, Texas",
    highlights: ["Original unsorted maal", "Har season ki variety", "Container aur bale dono mein dastiyab"],
  },
  {
    slug: "credential",
    name: "Credential Clothing",
    urdu: "کریڈینشل",
    image: "/images/credential.jpg",
    short: "Untouched original maal — kapre, shoes aur accessories sab saath.",
    description:
      "Credential ka matlab hai woh maal jo donation ke baad seedha pack hota hai — koi chhantai nahi. Is liye is mein achhi quality aur branded items zyada milte hain. Bade importers aur sorting plants ki pehli pasand.",
    grades: ["Untouched Original"],
    packing: ["Loose in Container", "Gaylords"],
    weight: "40,000 – 43,000 lbs per 40ft HC container",
    origin: "Florida, Massachusetts, New Hampshire, Ohio",
    highlights: ["Bilkul untouched", "Branded items ka zyada ratio", "Shoes & accessories shamil"],
  },
  {
    slug: "premium-shoes",
    name: "Premium Used Shoes",
    urdu: "پریمیم جوتے",
    image: "/images/shoes-premium.jpg",
    short: "Grade A & B mixed shoes — sports, casual, formal aur ladies.",
    description:
      "Premium shoes ki loads mein sports, joggers, formal, ladies aur kids shoes shamil hain. Har load mein pairs aur quality ka khayal rakha jata hai taake retailer ko seedha bechne layak maal mile.",
    grades: ["Grade A", "Grade B"],
    packing: ["Gaylords", "Capsacks", "Bags (25 kg)"],
    weight: "Container & 53ft trailer loads",
    origin: "Colorado, South Carolina, Florida",
    highlights: ["Sports & branded joggers", "Pairs tied", "Retail-ready quality"],
  },
  {
    slug: "single-paired-shoes",
    name: "Single & Paired Shoes",
    urdu: "سنگل اور جوڑی جوتے",
    image: "/images/shoes-single.jpg",
    short: "Goodwill aur private charities se regular supply, mixed singles & pairs.",
    description:
      "Kam budget mein zyada maal chahiye? Single & paired shoes ki loads sorting aur repairing walon ke liye munafa-bakhsh hain. Regular supply har mahine dastiyab hai.",
    grades: ["Mixed Single & Paired"],
    packing: ["Gaylords", "Capsacks"],
    weight: "Container & trailer loads",
    origin: "Colorado, Virginia, Florida",
    highlights: ["Har mahine regular supply", "Kam rate, zyada maal", "Sorting ke liye behtareen"],
  },
  {
    slug: "accessories",
    name: "Used Accessories",
    urdu: "ایکسیسریز",
    image: "/images/accessories.jpg",
    short: "Belts, purses, bags aur branded accessories ki mixed loads.",
    description:
      "Accessories loads mein ladies purses, handbags, belts, wallets aur doosri cheezein hoti hain. Kai items branded hote hain jo retail mein achhe rate par bikte hain.",
    grades: ["Mixed", "Branded Pick"],
    packing: ["Gaylords", "Boxes"],
    weight: "Mix loads ke saath ya alag",
    origin: "USA (multiple states)",
    highlights: ["Branded purses & bags", "Belts & wallets", "Shoes ke saath mix load bhi"],
  },
  {
    slug: "hard-toys",
    name: "Used Hard Toys",
    urdu: "پلاسٹک کھلونے",
    image: "/images/hard-toys.jpg",
    short: "Plastic aur hard toys — cars, figures, blocks aur bohat kuch.",
    description:
      "Hard toys ki loads mein plastic cars, action figures, blocks, kitchen sets aur educational toys shamil hote hain. Toy markets aur landa dealers ke liye tezi se bikne wala maal.",
    grades: ["Mixed"],
    packing: ["Gaylords", "Capsacks"],
    weight: "Container & trailer loads",
    origin: "USA",
    highlights: ["Tez bikne wala maal", "Har umar ke bachon ke liye", "Container mix mein bhi"],
  },
  {
    slug: "soft-toys",
    name: "Used Soft Toys",
    urdu: "نرم کھلونے",
    image: "/images/soft-toys.jpg",
    short: "Teddy bears aur stuffed toys — premium, unsorted quality.",
    description:
      "Soft toys ki premium loads mein teddy bears, stuffed animals aur cartoon characters hote hain. Saaf aur achhi halat ka maal jo gift shops aur bazaar dono mein chalta hai.",
    grades: ["Premium Unsorted"],
    packing: ["Gaylords", "Capsacks"],
    weight: "Container & trailer loads",
    origin: "USA",
    highlights: ["Premium quality", "Teddy bears & characters", "Gift shops ke liye best"],
  },
  {
    slug: "bric-a-brac",
    name: "Bric-a-Brac & Houseware",
    urdu: "گھریلو سامان",
    image: "/images/bric-a-brac.jpg",
    short: "Crockery, decoration pieces, frames aur ghar ka used saman.",
    description:
      "Bric-a-brac mein crockery, glassware, decoration pieces, photo frames, kitchen ka saman aur ghar ki doosri cheezein shamil hain. Sunday bazaar aur houseware dealers ke liye.",
    grades: ["Mixed"],
    packing: ["Gaylords", "Boxes"],
    weight: "40ft container & 53ft trailer",
    origin: "USA",
    highlights: ["Crockery & decoration", "Kitchen items", "Bohat variety"],
  },
  {
    slug: "plastic-scrap",
    name: "Plastic Scrap",
    urdu: "پلاسٹک اسکریپ",
    image: "/images/scrap.jpg",
    short: "HDPE drum regrind, LDPE film aur EVA roll scrap — recycling ke liye.",
    description:
      "Recycling industry ke liye hum HDPE drum regrind, LDPE film scrap aur EVA film roll scrap import karte hain. Saaf aur sorted maal, factories ki zaroorat ke mutabiq.",
    grades: ["HDPE Drum Regrind", "LDPE Film Scrap", "EVA Film Roll Scrap"],
    packing: ["Bales", "Jumbo Bags"],
    weight: "Container loads",
    origin: "USA",
    highlights: ["Saaf, sorted scrap", "Factories ke liye regular supply", "Lab-tested on request"],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export type Arrival = {
  title: string;
  productSlug: string;
  date: string;
  status: "Available" | "Limited" | "Booking Open";
  details: string;
  image: string;
};

export const arrivals: Arrival[] = [
  {
    title: "Credential Container — Florida",
    productSlug: "credential",
    date: "28 Nov 2026",
    status: "Available",
    details: "40ft HC · 42,500 lbs · Untouched original",
    image: "/images/credential.jpg",
  },
  {
    title: "Premium Shoes Grade A",
    productSlug: "premium-shoes",
    date: "24 Nov 2026",
    status: "Limited",
    details: "38 gaylords · Sports & joggers zyada",
    image: "/images/shoes-premium.jpg",
  },
  {
    title: "Mixed Rags — Texas Load",
    productSlug: "mixed-rags",
    date: "20 Nov 2026",
    status: "Available",
    details: "100 kg bales · Winter items shamil",
    image: "/images/mixed-rags.jpg",
  },
  {
    title: "Soft Toys Premium",
    productSlug: "soft-toys",
    date: "18 Nov 2026",
    status: "Limited",
    details: "22 gaylords · Teddy bears zyada",
    image: "/images/soft-toys.jpg",
  },
  {
    title: "Accessories Mix Load",
    productSlug: "accessories",
    date: "Dec 2026 (Expected)",
    status: "Booking Open",
    details: "Purses, belts & bags · Advance booking",
    image: "/images/accessories.jpg",
  },
  {
    title: "HDPE Drum Regrind",
    productSlug: "plastic-scrap",
    date: "Dec 2026 (Expected)",
    status: "Booking Open",
    details: "2 containers · Factory orders welcome",
    image: "/images/scrap.jpg",
  },
];

export const steps = [
  {
    title: "Inquiry Bhejein",
    text: "WhatsApp, call ya form ke zariye batayein ke aap ko kaunsa maal aur kitni quantity chahiye.",
  },
  {
    title: "Rate & Details",
    text: "Hum aap ko current rate, photos/videos aur maal ki poori details bhejte hain.",
  },
  {
    title: "Godown Visit / Booking",
    text: "Aap godown aa kar maal dekh sakte hain. Pasand aane par advance de kar booking confirm karein.",
  },
  {
    title: "Payment",
    text: "Bank transfer ya cash — baqi payment delivery se pehle. Har deal ki pakki receipt.",
  },
  {
    title: "Delivery",
    text: "Karachi godown se pickup, ya poore Pakistan mein goods transport ke zariye delivery.",
  },
];

export const cities = [
  "Karachi", "Lahore", "Faisalabad", "Rawalpindi", "Islamabad", "Peshawar",
  "Multan", "Hyderabad", "Gujranwala", "Sialkot", "Quetta", "Sukkur",
];

export const faqs = [
  {
    q: "Minimum order kitna hai?",
    a: "Bales mein minimum 10 bales, aur poora container bhi book kiya ja sakta hai. Exact quantity ke liye WhatsApp par rabta karein.",
  },
  {
    q: "Kya maal dekhne ke liye godown aa sakte hain?",
    a: "Ji bilkul! Hamara godown Mon–Sat 9 AM se 7 PM tak khula hai. Aane se pehle call kar lein.",
  },
  {
    q: "Delivery kin shehron mein hoti hai?",
    a: "Poore Pakistan mein — Karachi, Lahore, Faisalabad, Peshawar, Islamabad aur doosre shehron mein goods transport ke zariye.",
  },
  {
    q: "Payment ka tareeqa kya hai?",
    a: "Advance booking amount, aur baqi payment delivery se pehle. Bank transfer aur cash dono qabool hain.",
  },
];

export const gallery = [
  { src: "/images/hero-ship.jpg", alt: "USA se aane wala container ship", tag: "Shipping" },
  { src: "/images/warehouse-1.jpg", alt: "Hamara godown", tag: "Godown" },
  { src: "/images/mixed-rags.jpg", alt: "Mixed rags ka maal", tag: "Maal" },
  { src: "/images/port.jpg", alt: "Port par containers", tag: "Shipping" },
  { src: "/images/shoes-premium.jpg", alt: "Premium shoes", tag: "Maal" },
  { src: "/images/warehouse-2.jpg", alt: "Godown storage", tag: "Godown" },
  { src: "/images/truck.jpg", alt: "Delivery truck", tag: "Delivery" },
  { src: "/images/credential.jpg", alt: "Credential maal", tag: "Maal" },
  { src: "/images/port-ship.jpg", alt: "Port par unloading", tag: "Shipping" },
  { src: "/images/hard-toys.jpg", alt: "Hard toys", tag: "Maal" },
  { src: "/images/warehouse-3.jpg", alt: "Godown racks", tag: "Godown" },
  { src: "/images/truck-road.jpg", alt: "Maal ki delivery", tag: "Delivery" },
  { src: "/images/accessories.jpg", alt: "Accessories", tag: "Maal" },
  { src: "/images/tshirts.jpg", alt: "Sorted t-shirts", tag: "Maal" },
  { src: "/images/sweaters.jpg", alt: "Winter items", tag: "Maal" },
  { src: "/images/soft-toys.jpg", alt: "Soft toys", tag: "Maal" },
];

export const testimonials = [
  {
    name: "Haji Muhammad Aslam",
    city: "Lahore — Landa Bazaar",
    text: "Khan & Sons se 5 saal se maal le raha hoon. Jo dikhate hain wahi dete hain — kabhi shikayat ka mauqa nahi mila.",
  },
  {
    name: "Imran Traders",
    city: "Faisalabad",
    text: "Credential ka maal bohat zabardast tha. Delivery bhi time par hui aur rate bhi munasib.",
  },
  {
    name: "Shahid Shoes Center",
    city: "Peshawar",
    text: "Shoes ki quality Grade A thi jaisa bataya gaya tha. Ab regular order karta hoon.",
  },
];

export const nav = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/new-arrivals", label: "New Arrivals" },
  { href: "/about", label: "About Us" },
  { href: "/how-we-work", label: "How We Work" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];
