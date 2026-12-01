import type { Metadata } from "next";
import { locale as rootLocale } from "next/root-params";
import { getTranslations } from "next-intl/server";
import { Onboarding } from "@/components/academic/onboarding";
import { Glow } from "@/components/brand/glow";
import { Logo } from "@/components/brand/logo";
import { Disclaimer } from "@/components/shared/disclaimer";
import { JsonLd } from "@/components/shared/json-ld";
import { resumeScript } from "@/lib/boot-script";
import { alternatesFor, socialFor } from "@/lib/seo";
import { site } from "@/lib/site";
import { getCatalogue } from "@/lib/timetable/data";
import { localized } from "@/lib/timetable/paths";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await rootLocale();
  const t = await getTranslations("Metadata");

  return {
    title: { absolute: t("homeTitle") },
    alternates: alternatesFor(locale, "/"),
    ...socialFor(locale, {
      title: t("homeTitle"),
      description: t("description"),
      url: localized(locale, "/"),
      imageAlt: t("ogImageAlt"),
    }),
  };
}

export default async function HomePage() {
  const [locale, catalogue, t, metadata] = await Promise.all([
    rootLocale(),
    getCatalogue(),
    getTranslations("Onboarding"),
    getTranslations("Metadata"),
  ]);
  const url = site.url + localized(locale, "/");

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: resumeScript(locale) }} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              name: site.name,
              alternateName: metadata("tagline"),
              url,
              inLanguage: locale,
            },
            {
              "@type": "WebApplication",
              name: site.name,
              url,
              description: metadata("description"),
              applicationCategory: "EducationalApplication",
              operatingSystem: "Any",
              isAccessibleForFree: true,
              offers: { "@type": "Offer", price: "0", priceCurrency: "DZD" },
              author: { "@type": "Person", ...site.author },
              about: {
                "@type": "CollegeOrUniversity",
                name: "USTHB",
                url: "https://www.usthb.dz",
              },
            },
          ],
        }}
      />

      <div className="mx-auto flex min-h-dvh w-full max-w-140 flex-col px-gutter pt-4 pb-5 lg:grid lg:max-w-none lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-[6vw] lg:py-12">
        <main className="flex flex-1 flex-col lg:max-w-140 lg:flex-none">
          <Logo className="mt-1.5 h-7.5 w-auto shrink-0 self-start [view-transition-name:edtly-logo] lg:mb-14 lg:h-8" />

          <h1 className="sr-only">{metadata("homeTitle")}</h1>

          <div className="flex flex-col gap-2 pt-8 pb-7 lg:pt-0">
            <h2 className="text-screen lg:text-display">{t("title")}</h2>
            <p className="max-w-[34ch] text-label text-foreground-secondary lg:text-lg">
              {t("description")}
            </p>
          </div>

          <Onboarding catalogue={catalogue} />

          <p className="mt-auto pt-8 text-center font-mono text-meta text-foreground-muted lg:mt-0 lg:pt-7 lg:text-left">
            {t("footnote")}
          </p>

          <Disclaimer className="hidden pt-2 lg:flex" />
        </main>

        <Glow className="hidden w-full max-w-[min(40vw,36rem)] justify-self-center lg:block" />
      </div>
    </>
  );
}
