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
      ? "Kreko - Servicio al franquiciado"
      : "Kreko - Franchisee service",
    description: isEs
      ? "Acompañamiento integral para tu tienda: apertura, gestión diaria, formación y crédito. Nunca recorres el camino solo."
      : "End-to-end support for your store: opening, daily management, training, and credit. You never walk the path alone.",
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
