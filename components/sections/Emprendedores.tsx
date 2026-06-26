import Button from "@/components/ui/Button";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import type { Dictionary } from "@/lib/dictionaries/types";

interface EmprendedoresProps {
  dict: Dictionary;
}

export default function Emprendedores({ dict }: EmprendedoresProps) {
  const data = dict.home.emprendedores;
  return (
    <section className="py-24">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="mb-4 font-[family-name:var(--font-inter-tight)] text-sm font-medium uppercase tracking-wider text-body-text">
            {data.label}
          </h2>
          <p className="font-[family-name:var(--font-inter-tight)] text-3xl font-medium text-foreground lg:text-[40px] lg:leading-tight">
            {data.title}
          </p>
          <div className="mt-6 flex flex-col gap-4">
            {data.body.map((p, i) => (
              <p key={i} className="text-base leading-relaxed text-body-text">
                {p}
              </p>
            ))}
          </div>
          <div className="mt-8">
            <Button href={data.cta.href}>{data.cta.label}</Button>
          </div>
        </div>
        <PhotoPlaceholder
          ratio="aspect-[4/3]"
          label="Franquiciado"
          src={data.image}
          alt={data.title}
        />
      </div>
    </section>
  );
}
