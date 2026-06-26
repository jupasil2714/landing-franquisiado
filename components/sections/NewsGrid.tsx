import Button from "@/components/ui/Button";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import type { Dictionary } from "@/lib/dictionaries/types";

interface NewsGridProps {
  dict: Dictionary;
}

export default function NewsGrid({ dict }: NewsGridProps) {
  const data = dict.home.noticias;
  return (
    <section className="bg-clean-gray py-24">
      <div className="mx-auto max-w-[1440px] px-8">
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[640px]">
            <h2 className="mb-4 font-[family-name:var(--font-inter-tight)] text-sm font-medium uppercase tracking-wider text-body-text">
              {data.label}
            </h2>
            <p className="font-[family-name:var(--font-inter-tight)] text-3xl font-medium text-foreground lg:text-[40px] lg:leading-tight">
              {data.title}
            </p>
          </div>
          <Button href={data.cta.href} variant="secondary">
            {data.cta.label}
          </Button>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {data.cards.map((card, i) => (
            <a
              key={i}
              href={card.href}
              className="group flex flex-col overflow-hidden rounded-3xl bg-white transition-shadow duration-300 hover:shadow-lg"
            >
              <PhotoPlaceholder
                ratio="aspect-[16/10]"
                label={card.tag}
                src={card.image}
                alt={card.title}
                rounded="rounded-none"
              />
              <div className="flex flex-1 flex-col p-6">
                <span className="text-xs font-medium uppercase tracking-wider text-accent">
                  {card.tag}
                </span>
                <h3 className="mt-3 flex-1 text-lg font-medium leading-snug text-foreground">
                  {card.title}
                </h3>
                <span className="mt-4 text-sm font-medium text-accent transition-colors group-hover:text-accent-dark">
                  {dict.readMore} →
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
