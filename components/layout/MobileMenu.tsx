"use client";

import { useState } from "react";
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
  const [expanded, setExpanded] = useState<string | null>(null);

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
        className={`absolute top-0 right-0 flex h-full w-80 flex-col bg-white p-6 shadow-xl transition-transform duration-300 ${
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

        <div className="flex flex-1 flex-col gap-1 overflow-y-auto">
          {dict.nav.items.map((item) => (
            <div key={item.label}>
              {item.children ? (
                <>
                  <button
                    onClick={() =>
                      setExpanded(expanded === item.label ? null : item.label)
                    }
                    className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-base text-foreground transition-colors hover:bg-clean-gray"
                  >
                    {item.label}
                    <svg
                      className={`h-4 w-4 transition-transform duration-200 ${
                        expanded === item.label ? "rotate-180" : ""
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                  </button>
                  {expanded === item.label && (
                    <div className="ml-3 flex flex-col border-l border-foreground/10 pl-3">
                      {item.children.map((child) => (
                        <a
                          key={child.href}
                          href={child.href}
                          onClick={onClose}
                          className="rounded-lg px-4 py-2.5 text-sm text-foreground/70 transition-colors hover:bg-clean-gray"
                        >
                          {child.label}
                        </a>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <a
                  href={item.href}
                  onClick={onClose}
                  className="block rounded-lg px-4 py-3 text-base text-foreground transition-colors hover:bg-clean-gray"
                >
                  {item.label}
                </a>
              )}
            </div>
          ))}

          <a
            href={`/${otherLocale}`}
            className="mt-2 rounded-lg px-4 py-3 text-base text-foreground/70 transition-colors hover:bg-clean-gray"
          >
            {dict.langSwitch}
          </a>
        </div>

        <div className="mt-6">
          <Button href={dict.nav.ctaHref} className="w-full justify-center">
            {dict.nav.cta}
          </Button>
        </div>
      </div>
    </div>
  );
}
