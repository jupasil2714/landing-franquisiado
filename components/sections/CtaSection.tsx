import Button from "@/components/ui/Button";
import type { Dictionary } from "@/lib/dictionaries/types";
import type { Locale } from "@/lib/i18n";

interface CtaSectionProps {
  dict: Dictionary;
  locale: Locale;
}

export default function CtaSection({ dict, locale }: CtaSectionProps) {
  return (
    <section id="cta" className="py-24">
      <div className="mx-auto max-w-[1440px] px-8">
        <div className="overflow-hidden rounded-3xl bg-navy px-8 py-16 text-center lg:px-16 lg:py-20">
          <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white/80">
            {dict.cta.label}
          </span>
          <h2 className="mx-auto mt-6 max-w-[680px] font-[family-name:var(--font-inter-tight)] text-3xl font-semibold text-white lg:text-[44px] lg:leading-tight">
            {dict.cta.title}
          </h2>
          <p className="mx-auto mt-6 max-w-[520px] text-base leading-relaxed text-white/60">
            {dict.cta.subtitle}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href={`/${locale}/contacto`}>{dict.cta.button}</Button>
            <a
              href={`mailto:${dict.cta.email}`}
              className="text-sm font-medium text-white/80 transition-colors hover:text-white"
            >
              {dict.cta.secondary} →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
