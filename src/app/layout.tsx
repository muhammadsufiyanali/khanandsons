import type { Metadata } from "next";
import { Noto_Nastaliq_Urdu, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });
const nastaliq = Noto_Nastaliq_Urdu({ variable: "--font-nastaliq", subsets: ["arabic"], weight: ["400", "600"] });

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000",
  ),
  title: {
    default: "Khan & Sons — USA Used Clothing & Shoes Importers in Pakistan",
    template: "%s | Khan & Sons",
  },
  description:
    "Khan & Sons: America se original used clothing (landa), credential, shoes, accessories, toys aur plastic scrap ke direct importers. Poore Pakistan mein wholesale supply.",
  keywords: ["landa wholesale", "used clothing Pakistan", "credential", "used shoes wholesale", "Khan & Sons", "Karachi importer"],
  openGraph: {
    title: "Khan & Sons — USA se Direct Import",
    description: "Used clothing, credential, shoes, toys aur scrap — poore Pakistan mein wholesale supply.",
    images: ["/images/hero-ship.jpg"],
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} ${nastaliq.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
