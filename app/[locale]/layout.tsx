import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { isLocale } from "@/lib/i18n";

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <div className="page-shell">
      <Navbar locale={locale} />
      {children}
    </div>
  );
}
