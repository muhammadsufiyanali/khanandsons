import type { Metadata } from "next";
import { Playfair_Display, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], weight: ["400", "700"] });
const source = Source_Sans_3({ variable: "--font-source", subsets: ["latin"], weight: ["400", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000",
  ),
  title: "Khan & Sons — Importers of Used Clothing, Shoes & Recyclables | Pakistan",
  description:
    "Khan & Sons imports used clothing, credential loads, shoes, accessories, toys and plastic scrap directly from the USA and supplies wholesalers across Pakistan.",
  openGraph: {
    title: "Khan & Sons — Importers & Wholesalers",
    description: "Used clothing, credential, shoes, accessories, toys and recyclables — sourced from the USA, supplied across Pakistan.",
    images: ["/images/hero.jpg"],
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${playfair.variable} ${source.variable} antialiased`}>
      <body className="font-sans text-[16.5px]">{children}</body>
    </html>
  );
}
