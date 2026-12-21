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
import { socialFor } from "@/lib/seo";
import { site } from "@/lib/site";
import { MotionProvider } from "@/providers/motion-provider";
import { ThemeProvider } from "@/providers/theme-provider";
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

  return {
    metadataBase: new URL(site.url),
    applicationName: site.name,
    authors: [site.author],
    creator: site.author.name,
    category: "education",
    formatDetection: { telephone: false, email: false, address: false },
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
    ...socialFor(locale, {
      title: t("title"),
      description: t("description"),
      url: `/${locale}`,
      imageAlt: t("ogImageAlt"),
    }),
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
        <body className="min-h-dvh" suppressHydrationWarning>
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
            </ThemeProvider>
          </NextIntlClientProvider>
        </body>
      </html>
    </ViewTransitions>
  );
}
