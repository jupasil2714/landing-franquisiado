"use client";

import { useState } from "react";
import Image from "next/image";
import type { Dictionary } from "@/lib/dictionaries/types";
import type { Locale } from "@/lib/i18n";
import MobileMenu from "./MobileMenu";
import Button from "@/components/ui/Button";

interface NavbarProps {
  dict: Dictionary;
  locale: Locale;
}

export default function Navbar({ dict, locale }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const otherLocale = locale === "es" ? "en" : "es";

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 shadow-sm backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-8 py-4">
          {/* Logo */}
          <a href={`/${locale}`} className="flex items-center">
            <Image
              src="/logo.png"
              alt="Kreko"
              width={120}
              height={36}
              className="h-9 w-auto"
              priority
            />
          </a>

          {/* Desktop Links */}
          <div className="hidden items-center gap-7 lg:flex">
            {dict.nav.items.map((item) => (
              <div key={item.label} className="group relative">
                <a
                  href={item.href}
                  className="flex items-center gap-1 py-2 text-base text-foreground transition-colors hover:text-foreground/60"
                >
                  {item.label}
                  {item.children && (
                    <svg
                      className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                  )}
                </a>

                {item.children && (
                  <div className="invisible absolute left-0 top-full z-10 min-w-[240px] translate-y-1 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <div className="rounded-2xl border border-foreground/5 bg-white p-2 shadow-lg">
                      {item.children.map((child) => (
                        <a
                          key={child.href}
                          href={child.href}
                          className="block rounded-xl px-4 py-2.5 text-sm text-foreground/80 transition-colors hover:bg-clean-gray hover:text-foreground"
                        >
                          {child.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Language switcher */}
            <a
              href={`/${otherLocale}`}
              className="rounded-full border border-foreground/10 px-3 py-1 text-sm text-foreground transition-colors hover:bg-clean-gray"
            >
              {dict.langSwitch}
            </a>

            <Button href={dict.nav.ctaHref}>{dict.nav.cta}</Button>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </nav>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        dict={dict}
        locale={locale}
      />
    </>
  );
}
