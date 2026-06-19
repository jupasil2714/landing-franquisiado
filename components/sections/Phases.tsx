import type { Dictionary } from "@/lib/dictionaries/types";

interface PhasesProps {
  dict: Dictionary;
}

export default function Phases({ dict }: PhasesProps) {
  return (
    <section id="phases" className="py-24">
      <div className="mx-auto max-w-[1440px] px-8">
        <div className="max-w-[760px]">
          <h2 className="mb-4 font-[family-name:var(--font-inter-tight)] text-sm font-medium uppercase tracking-wider text-body-text">
            {dict.phases.label}
          </h2>
          <p className="font-[family-name:var(--font-inter-tight)] text-3xl font-medium text-foreground lg:text-[40px] lg:leading-tight">
            {dict.phases.title}
          </p>
          <p className="mt-6 text-base leading-relaxed text-body-text">
            {dict.phases.subtitle}
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {dict.phases.items.map((phase, i) => (
            <div
              key={i}
              className="flex flex-col rounded-3xl border border-foreground/5 bg-white p-8 transition-shadow duration-300 hover:shadow-lg lg:p-10"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent-light font-[family-name:var(--font-inter-tight)] text-lg font-semibold text-accent-dark">
                  {phase.number}
                </span>
                <h3 className="font-[family-name:var(--font-inter-tight)] text-xl font-semibold text-foreground lg:text-2xl">
                  {phase.title}
                </h3>
              </div>
              <p className="mt-5 text-base font-medium text-foreground">
                {phase.tagline}
              </p>
              <ul className="mt-5 flex flex-col gap-3">
                {phase.services.map((service, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm text-body-text">
                    <svg
                      className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 12.75l6 6 9-13.5"
                      />
                    </svg>
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
