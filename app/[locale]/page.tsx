import { isValidLocale, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import Hero from "@/components/sections/Hero";
import StatsBand from "@/components/sections/StatsBand";
import Emprendedores from "@/components/sections/Emprendedores";
import Modelo from "@/components/sections/Modelo";
import Cifras from "@/components/sections/Cifras";
import NewsGrid from "@/components/sections/NewsGrid";
import WebinarBanner from "@/components/sections/WebinarBanner";
import StoresCarousel from "@/components/sections/StoresCarousel";
import LeaderText from "@/components/sections/LeaderText";
import CtaSection from "@/components/sections/CtaSection";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const validLocale: Locale = isValidLocale(locale) ? locale : "es";
  const dict = getDictionary(validLocale);

  return (
    <>
      <Hero dict={dict} locale={validLocale} />
      <StatsBand dict={dict} />
      <Emprendedores dict={dict} />
      <Modelo dict={dict} />
      <Cifras dict={dict} />
      <NewsGrid dict={dict} />
      <WebinarBanner dict={dict} />
      <StoresCarousel dict={dict} />
      <LeaderText dict={dict} />
      <CtaSection dict={dict} locale={validLocale} />
    </>
  );
}
