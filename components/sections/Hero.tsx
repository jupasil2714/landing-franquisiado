"use client";

import { useRef, useEffect, useCallback } from "react";
import Button from "@/components/ui/Button";
import type { Dictionary } from "@/lib/dictionaries/types";
import type { Locale } from "@/lib/i18n";

interface HeroProps {
  dict: Dictionary;
  locale: Locale;
}

export default function Hero({ dict, locale }: HeroProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const mouse = useRef({ x: 0.5, y: 0.5 });
  const current = useRef({ x: 0.5, y: 0.5 });
  const raf = useRef<number>(0);

  const animate = useCallback(() => {
    const ease = 0.05;
    current.current.x += (mouse.current.x - current.current.x) * ease;
    current.current.y += (mouse.current.y - current.current.y) * ease;

    if (headingRef.current) {
      headingRef.current.style.setProperty(
        "--gradient-x",
        `${current.current.x * 100}%`,
      );
      headingRef.current.style.setProperty(
        "--gradient-y",
        `${current.current.y * 100}%`,
      );
    }

    raf.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      mouse.current.x = (e.clientX - rect.left) / rect.width;
      mouse.current.y = (e.clientY - rect.top) / rect.height;
    };

    el.addEventListener("mousemove", onMove);
    raf.current = requestAnimationFrame(animate);

    return () => {
      el.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf.current);
    };
  }, [animate]);

  return (
    <section className="relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-20">
      <div className="mx-auto max-w-[1440px] px-8">
        <div className="text-center">
          <span className="inline-block rounded-full bg-accent-light px-4 py-1.5 text-sm font-medium text-accent-dark">
            {dict.home.hero.label}
          </span>
          <h1
            ref={headingRef}
            data-text={dict.home.hero.title}
            className="hero-gradient-heading mx-auto mt-6 max-w-[900px] font-[family-name:var(--font-inter-tight)] text-[40px] font-medium leading-[1.15] text-foreground md:text-[60px] md:leading-[1.15] lg:text-[76px] lg:leading-[1.2]"
            style={
              {
                "--gradient-x": "50%",
                "--gradient-y": "25%",
              } as React.CSSProperties
            }
          >
            {dict.home.hero.title}
          </h1>
          <p className="mx-auto mt-8 max-w-[620px] text-base leading-relaxed text-body-text">
            {dict.home.hero.subtitle}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href={`/${locale}/contacto`}>{dict.home.hero.cta}</Button>
            <Button href={`/${locale}/como-abrir`} variant="secondary">
              {dict.home.hero.ctaSecondary}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
