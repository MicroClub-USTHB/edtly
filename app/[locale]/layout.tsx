import type { Metadata, Viewport } from "next";
import { locale as rootLocale } from "next/root-params";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { ViewTransitions } from "next-view-transitions";
import { ServiceWorker } from "@/components/pwa/service-worker";
import { LazyToaster } from "@/components/ui/lazy-toaster";
import { routing } from "@/i18n/routing";
import { bootScript } from "@/lib/boot-script";
import { fontVariables } from "@/lib/fonts";
import { startupImages } from "@/lib/pwa/splash";
import { ogLocales, site } from "@/lib/site";
import { MotionProvider } from "@/providers/motion-provider";
import { ThemeProvider } from "@/providers/theme-provider";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "@/styles/globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const unstable_paramMatching = { locale: "not-found" } as const;

export const viewport: Viewport = {
  themeColor: site.colors.background.dark,
  colorScheme: "dark light",
  viewportFit: "cover",
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await rootLocale();
  const t = await getTranslations("Metadata");
  const ogImage = site.ogImage.url[locale === "fr" ? "fr" : "en"];

  return {
    metadataBase: new URL(site.url),
    applicationName: site.name,
    title: { default: t("title"), template: `%s · ${site.name}` },
    description: t("description"),
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "48x48" },
        { url: "/icon.svg", type: "image/svg+xml" },
      ],
      apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
    },
    appleWebApp: {
      title: site.name,
      statusBarStyle: "default",
      startupImage: startupImages,
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: t("title"),
      description: t("description"),
      locale: ogLocales[locale as keyof typeof ogLocales],
      alternateLocale: routing.locales
        .filter((l) => l !== locale)
        .map((l) => ogLocales[l]),
      images: [
        {
          url: ogImage,
          width: site.ogImage.width,
          height: site.ogImage.height,
          alt: t("ogImageAlt"),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: [ogImage],
    },
  };
}

export default async function LocaleLayout({
  children,
}: LayoutProps<"/[locale]">) {
  const locale = await rootLocale();

  return (
    <ViewTransitions>
      <html
        lang={locale}
        className={`${fontVariables} antialiased`}
        suppressHydrationWarning
      >
        <body className="min-h-dvh">
          <script dangerouslySetInnerHTML={{ __html: bootScript }} />

          <NextIntlClientProvider>
            <ThemeProvider
              attribute="class"
              defaultTheme="dark"
              enableSystem
              disableTransitionOnChange
            >
              <MotionProvider>{children}</MotionProvider>

              <LazyToaster />
              <ServiceWorker />

              <Analytics />
              <SpeedInsights />
            </ThemeProvider>
          </NextIntlClientProvider>
        </body>
      </html>
    </ViewTransitions>
  );
}
