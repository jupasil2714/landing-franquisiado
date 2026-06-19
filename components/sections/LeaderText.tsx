import type { Dictionary } from "@/lib/dictionaries/types";

interface LeaderTextProps {
  dict: Dictionary;
}

export default function LeaderText({ dict }: LeaderTextProps) {
  const data = dict.home.lider;
  return (
    <section className="py-24">
      <div className="mx-auto max-w-[820px] px-8">
        <h2 className="font-[family-name:var(--font-inter-tight)] text-3xl font-medium text-foreground lg:text-[40px] lg:leading-tight">
          {data.title}
        </h2>
        <div className="mt-8 flex flex-col gap-5">
          {data.body.map((p, i) => (
            <p key={i} className="text-base leading-relaxed text-body-text">
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
