import { notFound } from "next/navigation";
import { isValidLocale, locales, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import PageRenderer from "@/components/PageRenderer";
import type { Metadata } from "next";

export function generateStaticParams() {
  const es = getDictionary("es");
  const slugs = Object.keys(es.pages);
  return locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const validLocale: Locale = isValidLocale(locale) ? locale : "es";
  const dict = getDictionary(validLocale);
  const page = dict.pages[slug];
  if (!page) return {};
  return {
    title: `Kreko - ${page.hero.title}`,
    description: page.hero.subtitle,
  };
}

export default async function DynamicPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const validLocale: Locale = isValidLocale(locale) ? locale : "es";
  const dict = getDictionary(validLocale);
  const page = dict.pages[slug];

  if (!page) notFound();

  return <PageRenderer page={page} dict={dict} locale={validLocale} />;
}
