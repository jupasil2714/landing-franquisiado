import { isValidLocale, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import Hero from "@/components/sections/Hero";
import Trust from "@/components/sections/Trust";
import Phases from "@/components/sections/Phases";
import Pillars from "@/components/sections/Pillars";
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
      <Trust dict={dict} />
      <Phases dict={dict} />
      <Pillars dict={dict} />
      <CtaSection dict={dict} locale={validLocale} />
    </>
  );
}
