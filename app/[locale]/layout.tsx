import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { isValidLocale, locales, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEs = locale === "es";
  return {
    title: isEs
      ? "Kreko - Programa de franquicias"
      : "Kreko - Franchise program",
    description: isEs
      ? "Únete a la red de tiendas que operan con tecnología, datos y crédito. Te acompañamos desde la apertura hasta el crecimiento."
      : "Join the network of stores that run on technology, data, and credit. We support you from opening to growth.",
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const validLocale: Locale = isValidLocale(locale) ? locale : "es";
  const dict = getDictionary(validLocale);

  return (
    <html
      lang={validLocale}
      className={`${inter.variable} ${interTight.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col">
        <Navbar dict={dict} locale={validLocale} />
        <main className="flex-1">{children}</main>
        <Footer dict={dict} />
      </body>
    </html>
  );
}
