import Link from "next/link";
import { Download } from "lucide-react";
import { siteContent } from "@/content/siteContent";
import { Locale } from "@/lib/i18n";
import { LanguageToggle } from "./LanguageToggle";

type NavbarProps = {
  locale: Locale;
};

export function Navbar({ locale }: NavbarProps) {
  const nav = siteContent[locale].nav;

  return (
    <header className="sticky top-0 z-50 border-b border-[rgba(123,143,119,0.1)] bg-[linear-gradient(180deg,rgba(251,247,240,0.86),rgba(249,244,236,0.76))] backdrop-blur-xl">
      <div className="container-shell flex items-center justify-between gap-6 py-5">
        <Link href={`/${locale}`} className="serif-heading text-2xl font-semibold tracking-[-0.03em] text-[var(--color-ink)] relative z-10 w-1/4">
          Yijia Sun
        </Link>

        {/* Desktop Navigation - Centered & Prominent */}
        <nav className="hidden items-center justify-center gap-8 md:flex flex-1">
          <Link href={`/${locale}`} className="text-base font-medium tracking-wide transition-all hover:text-[var(--color-ink)] hover:-translate-y-0.5 text-[var(--color-sage-deep)] opacity-80">
            {nav.home}
          </Link>
          <Link href={`/${locale}/beyond-resume`} className="text-base font-medium tracking-wide transition-all hover:text-[var(--color-ink)] hover:-translate-y-0.5 text-[var(--color-sage-deep)] opacity-80">
            {nav.beyondResume}
          </Link>
        </nav>

        <div className="flex items-center justify-end gap-3 md:gap-5 w-1/4">
          <LanguageToggle locale={locale} />

          <Link href="/files/resume-placeholder.pdf" className="button-primary text-sm" target="_blank">
            <Download className="h-4 w-4" />
            {nav.resume}
          </Link>
        </div>
      </div>
    </header>
  );
}
