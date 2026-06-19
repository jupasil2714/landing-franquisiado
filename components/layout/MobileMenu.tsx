"use client";

import Image from "next/image";
import type { Dictionary } from "@/lib/dictionaries/types";
import type { Locale } from "@/lib/i18n";
import Button from "@/components/ui/Button";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  dict: Dictionary;
  locale: Locale;
}

export default function MobileMenu({
  open,
  onClose,
  dict,
  locale,
}: MobileMenuProps) {
  const otherLocale = locale === "es" ? "en" : "es";

  return (
    <div
      className={`fixed inset-0 z-50 transition-all duration-300 lg:hidden ${
        open
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
      }`}
    >
      <div className="absolute inset-0 bg-black/20" onClick={onClose} />

      <div
        className={`absolute top-0 right-0 h-full w-80 bg-white p-6 shadow-xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="mb-8 flex items-center justify-between">
          <Image
            src="/logo.png"
            alt="Kreko"
            width={100}
            height={30}
            className="h-7 w-auto"
          />
          <button onClick={onClose} aria-label="Close menu">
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
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="flex flex-col gap-2">
          <a
            href={`/${locale}#phases`}
            className="rounded-lg px-4 py-3 text-base text-foreground/70 transition-colors hover:bg-clean-gray"
            onClick={onClose}
          >
            {dict.nav.phases}
          </a>
          <a
            href={`/${locale}#pillars`}
            className="rounded-lg px-4 py-3 text-base text-foreground/70 transition-colors hover:bg-clean-gray"
            onClick={onClose}
          >
            {dict.nav.support}
          </a>
          <a
            href={`/${locale}/contacto`}
            className="rounded-lg px-4 py-3 text-base text-foreground/70 transition-colors hover:bg-clean-gray"
            onClick={onClose}
          >
            {dict.nav.contact}
          </a>

          <a
            href={`/${otherLocale}`}
            className="rounded-lg px-4 py-3 text-base text-foreground/70 transition-colors hover:bg-clean-gray"
          >
            {dict.langSwitch}
          </a>
        </div>

        <div className="mt-8">
          <Button href={`/${locale}/contacto`} className="w-full justify-center">
            {dict.nav.cta}
          </Button>
        </div>
      </div>
    </div>
  );
}
