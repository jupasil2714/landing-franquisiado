import { isValidLocale, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import HubSpotForm from "./HubSpotForm";

export default async function ContactoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const validLocale: Locale = isValidLocale(locale) ? locale : "es";
  const dict = getDictionary(validLocale);

  return (
    <section className="min-h-screen bg-clean-gray pt-32 pb-24">
      <div className="mx-auto max-w-[700px] px-8">
        <div className="mb-12 text-center">
          <h1 className="mb-4 font-[family-name:var(--font-inter-tight)] text-4xl font-semibold text-foreground lg:text-[48px] lg:leading-tight">
            {dict.contactPage.title}
          </h1>
          <p className="text-lg text-body-text">
            {dict.contactPage.subtitle}
          </p>
        </div>

        <div className="rounded-3xl border border-foreground/5 bg-white p-8 lg:p-12">
          <HubSpotForm />
        </div>
      </div>
    </section>
  );
}
