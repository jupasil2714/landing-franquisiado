import type { Dictionary } from "@/lib/dictionaries/types";

interface TrustProps {
  dict: Dictionary;
}

export default function Trust({ dict }: TrustProps) {
  return (
    <section id="program" className="bg-clean-gray py-24">
      <div className="mx-auto max-w-[1440px] px-8">
        <div className="max-w-[760px]">
          <h2 className="mb-4 font-[family-name:var(--font-inter-tight)] text-sm font-medium uppercase tracking-wider text-body-text">
            {dict.trust.label}
          </h2>
          <p className="font-[family-name:var(--font-inter-tight)] text-3xl font-medium text-foreground lg:text-[40px] lg:leading-tight">
            {dict.trust.title}
          </p>
          <p className="mt-6 text-base leading-relaxed text-body-text">
            {dict.trust.subtitle}
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {dict.trust.stats.map((stat, i) => (
            <div key={i} className="rounded-2xl bg-white p-8">
              <p className="font-[family-name:var(--font-inter-tight)] text-4xl font-semibold text-accent lg:text-5xl">
                {stat.value}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-body-text">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
