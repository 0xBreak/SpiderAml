// Card for a research report in the blog list: same look as an article card (violet tone, picture on the right), but it links to a report page, not an MDX article.
import { ArrowRight, CalendarDays } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { date } from "@/lib/format";
import type { Locale } from "@/i18n/routing";

export async function ReportCard({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Research" });
  return (
    <Link
      href="/research/mixers-nov-2026"
      className="group relative flex items-stretch gap-2 overflow-hidden rounded-[18px] border border-[oklch(0.6_0.17_295/0.34)] bg-[radial-gradient(ellipse_at_88%_50%,oklch(0.6_0.17_295/0.22),transparent_55%),linear-gradient(135deg,oklch(0.6_0.17_295/0.10),transparent_60%)] p-5 shadow-[inset_0_1px_0_oklch(1_0_0/0.06)] transition duration-300 hover:border-[oklch(0.6_0.17_295/0.55)] hover:shadow-[0_8px_40px_-12px_oklch(0.6_0.17_295/0.5)] sm:gap-4 sm:p-7 lg:col-span-2"
    >
      <div className="relative z-10 flex min-w-0 flex-1 flex-col gap-3.5 sm:max-w-[54%]">
        <div className="flex flex-wrap items-center gap-3 text-sm text-silver-2">
          <span className="inline-flex items-center gap-2">
            <CalendarDays className="size-4 text-silver-3" aria-hidden />
            {date("2026-12-08", locale)}
          </span>
          <span className="rounded-full border border-[oklch(0.6_0.17_295/0.5)] bg-[oklch(0.6_0.17_295/0.08)] px-3 py-0.5 text-sm font-medium text-[oklch(0.8_0.12_295)]">{t("cardNote")}</span>
        </div>
        <h2 className="text-balance text-xl font-semibold leading-snug text-silver-1 sm:text-2xl">{t("mixersTitle")}</h2>
        <p className="line-clamp-3 text-sm leading-relaxed text-[oklch(0.84_0.012_214)] sm:text-[15px] sm:text-silver-2">{t("mixersDesc")}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-2 text-[15px] font-semibold text-[oklch(0.8_0.12_295)]">
          {t("card")}
          <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
        </span>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/blog/cards/mixers-nov-2026.webp"
        alt=""
        width={1200}
        height={676}
        loading="lazy"
        className="pointer-events-none absolute inset-y-0 right-0 h-full w-[62%] object-cover object-center opacity-40 transition duration-500 [mask-image:linear-gradient(to_right,transparent,black_55%)] group-hover:opacity-100 group-hover:scale-[1.03] sm:w-[52%] sm:opacity-95"
      />
    </Link>
  );
}
