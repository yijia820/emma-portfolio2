"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Locale, getAlternateLocale } from "@/lib/i18n";

type LanguageToggleProps = {
  locale: Locale;
};

export function LanguageToggle({ locale }: LanguageToggleProps) {
  const pathname = usePathname();
  const nextLocale = getAlternateLocale(locale);
  const nextPath = pathname.replace(`/${locale}`, `/${nextLocale}`) || `/${nextLocale}`;

  return (
    <Link
      href={nextPath}
      className="rounded-full border border-[rgba(123,143,119,0.18)] bg-[linear-gradient(180deg,rgba(255,251,246,0.82),rgba(247,241,233,0.74))] px-3 py-2 text-sm font-medium text-[var(--color-muted)] transition-all hover:-translate-y-0.5 hover:border-[rgba(123,143,119,0.3)] hover:text-[var(--color-ink)]"
    >
      EN / 中文
    </Link>
  );
}
