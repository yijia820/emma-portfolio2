import { redirect } from "next/navigation";
import { isLocale } from "@/lib/i18n";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export default async function XiaoyuzhouGrowthPage({ params }: PageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    redirect("/en/beyond-resume#growth-case");
  }

  redirect(`/${locale}/beyond-resume#growth-case`);
}
