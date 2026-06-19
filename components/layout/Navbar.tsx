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
          <div className="hidden items-center gap-8 lg:flex">
            <a
              href={`/${locale}#phases`}
              className="text-base text-foreground transition-colors hover:text-foreground/60"
            >
              {dict.nav.phases}
            </a>
            <a
              href={`/${locale}#pillars`}
              className="text-base text-foreground transition-colors hover:text-foreground/60"
            >
              {dict.nav.support}
            </a>
            <a
              href={`/${locale}/contacto`}
              className="text-base text-foreground transition-colors hover:text-foreground/60"
            >
              {dict.nav.contact}
            </a>

            {/* Language switcher */}
            <a
              href={`/${otherLocale}`}
              className="rounded-full border border-foreground/10 px-3 py-1 text-sm text-foreground transition-colors hover:bg-clean-gray"
            >
              {dict.langSwitch}
            </a>

            <Button href={`/${locale}/contacto`}>{dict.nav.cta}</Button>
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
