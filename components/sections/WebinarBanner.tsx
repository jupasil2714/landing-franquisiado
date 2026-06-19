import Button from "@/components/ui/Button";
import type { Dictionary } from "@/lib/dictionaries/types";

interface WebinarBannerProps {
  dict: Dictionary;
}

export default function WebinarBanner({ dict }: WebinarBannerProps) {
  const data = dict.home.webinars;
  return (
    <section className="py-24">
      <div className="mx-auto max-w-[1440px] px-8">
        <div className="relative overflow-hidden rounded-3xl bg-navy px-8 py-16 lg:px-16 lg:py-20">
          {/* decorative photo space */}
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 bg-gradient-to-l from-accent/30 to-transparent lg:block" />
          <div className="relative max-w-[560px]">
            <h2 className="font-[family-name:var(--font-inter-tight)] text-3xl font-semibold text-white lg:text-[40px] lg:leading-tight">
              {data.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/60">
              {data.subtitle}
            </p>
            <div className="mt-8">
              <Button href="#actualidad">{data.cta}</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
