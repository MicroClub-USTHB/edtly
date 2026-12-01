import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { ogLocales, site } from "@/lib/site";

export function alternatesFor(
  locale: string,
  path: string,
): NonNullable<Metadata["alternates"]> {
  const suffix = path === "/" ? "" : path;
  return {
    canonical: `/${locale}${suffix}`,
    languages: {
      ...Object.fromEntries(routing.locales.map((l) => [l, `/${l}${suffix}`])),
      "x-default": path,
    },
  };
}

type Locale = (typeof routing.locales)[number];

/**
 * Full openGraph and twitter blocks. A page's openGraph replaces the layout one entirely
 * (metadata merges shallowly), so every page repeats the shared fields. Same shape as USTHB Library.
 */
export function socialFor(
  locale: string,
  { title, description, url, imageAlt }: { title: string; description: string; url: string; imageAlt: string },
): Pick<Metadata, "openGraph" | "twitter"> {
  const current = locale as Locale;
  const image = site.ogImage.url[current === "fr" ? "fr" : "en"];
  return {
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description,
      url,
      locale: ogLocales[current],
      alternateLocale: routing.locales.filter((l) => l !== current).map((l) => ogLocales[l]),
      images: [{ url: image, width: site.ogImage.width, height: site.ogImage.height, alt: imageAlt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
