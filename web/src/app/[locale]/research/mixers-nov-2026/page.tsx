import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ReportFrame } from "@/components/ReportFrame";
import { seo, urlOf } from "@/lib/seo";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

const PATH = "/research/mixers-nov-2026";
// the report file exists per language; a language without a file gets a 404 (no copy in the wrong language)
const FILES: Partial<Record<string, string>> = { ru: "/reports/mixers-nov-2026.ru.html?embed", en: "/reports/mixers-nov-2026.en.html?embed" };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Research" });
  // the picture for link previews (Telegram, X, Facebook, LinkedIn): the same art as on the blog card, 1200x630, no text so it fits both languages
  const image = { url: "/og/mixers-nov-2026.jpg", width: 1200, height: 630, alt: t("mixersTitle") };
  return {
    title: t("mixersTitle"),
    description: t("mixersDesc"),
    ...seo(locale, PATH),
    openGraph: { type: "article", title: t("mixersTitle"), description: t("mixersDesc"), url: urlOf(locale, PATH), siteName: "SpiderAML", locale: locale === "en" ? "en_US" : "ru_RU", publishedTime: "2026-12-08", images: [image] },
    twitter: { card: "summary_large_image", title: t("mixersTitle"), description: t("mixersDesc"), images: [image.url] },
  };
}

export default async function MixersReport({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const src = FILES[locale];
  if (!src) notFound();
  const t = await getTranslations({ locale: locale as Locale, namespace: "Research" });
  return (
    <div className="space-y-5">
      {/* same column as the report text (max 1120 px, 24 px side padding from the sm breakpoint) so the heading lines up with it */}
      <div className="mx-auto w-full max-w-[1120px] space-y-3 px-0 sm:px-6">
        <Link href="/blog" className="link text-sm">
          {t("back")}
        </Link>
        <h1 className="text-balance text-2xl font-semibold tracking-tight text-silver-1 sm:text-3xl">{t("mixersTitle")}</h1>
      </div>
      <ReportFrame src={src} title={t("mixersTitle")} />
    </div>
  );
}
