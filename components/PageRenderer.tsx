import Button from "@/components/ui/Button";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import FaqAccordion from "@/components/ui/FaqAccordion";
import type { Block, Dictionary, Page } from "@/lib/dictionaries/types";
import type { Locale } from "@/lib/i18n";

interface PageRendererProps {
  page: Page;
  dict: Dictionary;
  locale: Locale;
}

function PageHero({ hero }: { hero: Page["hero"] }) {
  return (
    <section className="bg-clean-gray pt-32 pb-16 lg:pt-40 lg:pb-20">
      <div className="mx-auto max-w-[900px] px-8 text-center">
        {hero.label && (
          <span className="inline-block rounded-full bg-accent-light px-4 py-1.5 text-sm font-medium text-accent-dark">
            {hero.label}
          </span>
        )}
        <h1 className="mx-auto mt-6 max-w-[760px] font-[family-name:var(--font-inter-tight)] text-[36px] font-medium leading-[1.15] text-foreground md:text-[52px] md:leading-[1.15]">
          {hero.title}
        </h1>
        {hero.subtitle && (
          <p className="mx-auto mt-6 max-w-[560px] text-base leading-relaxed text-body-text">
            {hero.subtitle}
          </p>
        )}
      </div>
    </section>
  );
}

function SectionHeader({ label, title }: { label?: string; title: string }) {
  return (
    <div className="max-w-[760px]">
      {label && (
        <h2 className="mb-4 font-[family-name:var(--font-inter-tight)] text-sm font-medium uppercase tracking-wider text-body-text">
          {label}
        </h2>
      )}
      <p className="font-[family-name:var(--font-inter-tight)] text-3xl font-medium text-foreground lg:text-[40px] lg:leading-tight">
        {title}
      </p>
    </div>
  );
}

function BlockRenderer({
  block,
  index,
  dict,
  locale,
}: {
  block: Block;
  index: number;
  dict: Dictionary;
  locale: Locale;
}) {
  const alt = index % 2 === 1; // alternate backgrounds
  const bg = alt ? "bg-clean-gray" : "";

  switch (block.type) {
    case "textImage": {
      const imageFirst = block.imageSide === "left";
      return (
        <section className={`py-20 ${bg}`}>
          <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-8 lg:grid-cols-2 lg:gap-16">
            <PhotoPlaceholder
              ratio={block.ratio ?? "aspect-[4/3]"}
              label={block.photoLabel ?? "Foto"}
              src={block.image}
              alt={block.imageAlt ?? block.title}
              className={imageFirst ? "order-last lg:order-first" : "order-last"}
            />
            <div className={imageFirst ? "lg:order-last" : ""}>
              <SectionHeader label={block.label} title={block.title} />
              <div className="mt-6 flex flex-col gap-4">
                {block.body.map((p, i) => (
                  <p key={i} className="text-base leading-relaxed text-body-text">
                    {p}
                  </p>
                ))}
              </div>
              {block.cta && (
                <div className="mt-8">
                  <Button href={block.cta.href}>{block.cta.label}</Button>
                </div>
              )}
            </div>
          </div>
        </section>
      );
    }

    case "points":
      return (
        <section className={`py-20 ${bg}`}>
          <div className="mx-auto max-w-[1440px] px-8">
            <SectionHeader label={block.label} title={block.title} />
            {block.intro && (
              <p className="mt-6 max-w-[640px] text-base leading-relaxed text-body-text">
                {block.intro}
              </p>
            )}
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {block.points.map((point, i) => (
                <div key={i} className="rounded-2xl bg-white p-6 ring-1 ring-foreground/5">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
                    <svg
                      className="h-5 w-5 text-accent"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </div>
                  <h3 className="font-medium text-foreground">{point.title}</h3>
                  <p className="mt-2 text-sm text-body-text">{point.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      );

    case "stats":
      return (
        <section className={`py-20 ${bg}`}>
          <div className="mx-auto max-w-[1440px] px-8">
            {block.title && (
              <p className="mb-12 font-[family-name:var(--font-inter-tight)] text-3xl font-medium text-foreground lg:text-[40px]">
                {block.title}
              </p>
            )}
            <div
              className={`grid gap-8 sm:grid-cols-2 ${
                block.stats.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
              }`}
            >
              {block.stats.map((stat, i) => (
                <div key={i}>
                  <p className="font-[family-name:var(--font-inter-tight)] text-4xl font-semibold text-accent lg:text-5xl">
                    {stat.value}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-body-text">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      );

    case "cards":
      return (
        <section className={`py-20 ${bg}`}>
          <div className="mx-auto max-w-[1440px] px-8">
            <SectionHeader label={block.label} title={block.title} />
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {block.cards.map((card, i) => (
                <a
                  key={i}
                  href={card.href ?? "#"}
                  className="group flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-foreground/5 transition-shadow duration-300 hover:shadow-lg"
                >
                  <PhotoPlaceholder
                    ratio="aspect-[16/10]"
                    label={card.tag ?? "Foto"}
                    src={card.image}
                    alt={card.title}
                    rounded="rounded-none"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    {card.tag && (
                      <span className="text-xs font-medium uppercase tracking-wider text-accent">
                        {card.tag}
                      </span>
                    )}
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

    case "faq":
      return (
        <section className={`py-20 ${bg}`}>
          <div className="mx-auto max-w-[1440px] px-8">
            <div className="mb-12 text-center">
              {block.label && (
                <h2 className="mb-4 font-[family-name:var(--font-inter-tight)] text-sm font-medium uppercase tracking-wider text-body-text">
                  {block.label}
                </h2>
              )}
              <p className="font-[family-name:var(--font-inter-tight)] text-3xl font-medium text-foreground lg:text-[40px]">
                {block.title}
              </p>
            </div>
            <FaqAccordion items={block.items} />
          </div>
        </section>
      );

    case "richtext":
      return (
        <section className={`py-20 ${bg}`}>
          <div className="mx-auto max-w-[820px] px-8">
            {block.title && (
              <h2 className="font-[family-name:var(--font-inter-tight)] text-3xl font-medium text-foreground lg:text-[40px]">
                {block.title}
              </h2>
            )}
            <div className="mt-8 flex flex-col gap-5">
              {block.body.map((p, i) => (
                <p key={i} className="text-base leading-relaxed text-body-text">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>
      );

    case "cta":
      return (
        <section className="py-20">
          <div className="mx-auto max-w-[1440px] px-8">
            <div className="overflow-hidden rounded-3xl bg-navy px-8 py-16 text-center lg:px-16 lg:py-20">
              <h2 className="mx-auto max-w-[680px] font-[family-name:var(--font-inter-tight)] text-3xl font-semibold text-white lg:text-[40px] lg:leading-tight">
                {block.title}
              </h2>
              {block.subtitle && (
                <p className="mx-auto mt-6 max-w-[520px] text-base leading-relaxed text-white/60">
                  {block.subtitle}
                </p>
              )}
              <div className="mt-8">
                <Button href={`/${locale}/contacto`}>{block.button}</Button>
              </div>
            </div>
          </div>
        </section>
      );

    default:
      return null;
  }
}

export default function PageRenderer({ page, dict, locale }: PageRendererProps) {
  return (
    <>
      <PageHero hero={page.hero} />
      {page.blocks.map((block, i) => (
        <BlockRenderer key={i} block={block} index={i} dict={dict} locale={locale} />
      ))}
    </>
  );
}
