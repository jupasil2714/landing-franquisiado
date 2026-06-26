import Button from "@/components/ui/Button";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import type { Dictionary } from "@/lib/dictionaries/types";

interface ModeloProps {
  dict: Dictionary;
}

export default function Modelo({ dict }: ModeloProps) {
  const data = dict.home.modelo;
  return (
    <section className="bg-clean-gray py-24">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-8 lg:grid-cols-2 lg:gap-16">
        <PhotoPlaceholder
          ratio="aspect-[4/3]"
          label="Tienda"
          src={data.image}
          alt={data.title}
          className="order-last lg:order-first"
        />
        <div>
          <h2 className="mb-4 font-[family-name:var(--font-inter-tight)] text-sm font-medium uppercase tracking-wider text-body-text">
            {data.label}
          </h2>
          <p className="font-[family-name:var(--font-inter-tight)] text-3xl font-medium text-foreground lg:text-[40px] lg:leading-tight">
            {data.title}
          </p>
          <p className="mt-6 text-base leading-relaxed text-body-text">{data.intro}</p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {data.points.map((point, i) => (
              <div key={i} className="flex gap-3">
                <svg
                  className="mt-0.5 h-6 w-6 shrink-0 text-accent"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                <div>
                  <h3 className="font-medium text-foreground">{point.title}</h3>
                  <p className="mt-1 text-sm text-body-text">{point.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Button href={data.cta.href}>{data.cta.label}</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
