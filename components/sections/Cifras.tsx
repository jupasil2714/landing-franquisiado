import type { Dictionary } from "@/lib/dictionaries/types";

interface CifrasProps {
  dict: Dictionary;
}

export default function Cifras({ dict }: CifrasProps) {
  const data = dict.home.cifras;
  return (
    <section className="py-24">
      <div className="mx-auto max-w-[900px] px-8 text-center">
        <p className="font-[family-name:var(--font-inter-tight)] text-2xl font-medium leading-snug text-foreground lg:text-[32px] lg:leading-snug">
          {data.body[0]}
        </p>
        {data.body.slice(1).map((p, i) => (
          <p key={i} className="mx-auto mt-6 max-w-[640px] text-base leading-relaxed text-body-text">
            {p}
          </p>
        ))}
      </div>
    </section>
  );
}
