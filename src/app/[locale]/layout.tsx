import type { Metadata } from "next";
import "../globals.css";
import Script from "next/script";
import { Bricolage_Grotesque } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages, getTranslations } from "next-intl/server";
import { publishedLocales } from "@/i18n/routing";
import { SITE_NAME, SITE_URL, defaultOgImage } from "@/utils/seo";

const display = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  axes: ["opsz", "wdth"],
  variable: "--font-bricolage",
  display: "swap",
});

// Client components read only these namespaces; the rest stays on the server
const CLIENT_NAMESPACES = ["Nav", "Gallery", "Carousel", "StoreList", "Video", "LanguageSuggestion"] as const;

export function generateStaticParams() {
  return publishedLocales.map((locale) => ({ locale }));
}

// Fallback for routes without their own metadata (404). Pages use pageMetadata().
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Meta");
  const image = await defaultOgImage();
  return {
    metadataBase: new URL(SITE_URL),
    title: t("defaultTitle"),
    description: t("defaultDescription"),
    openGraph: { siteName: SITE_NAME, locale: t("ogLocale"), type: "website", images: [image] },
    twitter: { card: "summary_large_image", images: [image.url] },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[locale]">) {
  const locale = await getLocale();
  const messages = await getMessages();
  const clientMessages = Object.fromEntries(CLIENT_NAMESPACES.map((ns) => [ns, messages[ns]]));

  return (
    <html lang={locale} className={display.variable}>
      <head>
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/favicon/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon/favicon-16x16.png"
        />
        <link rel="manifest" href="/favicon/site.webmanifest" />
        <meta name="msapplication-TileColor" content="#da532c" />
        <meta name="theme-color" content="#ffffff" />

        {process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID ? (
          <>
            <Script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID}`}
              id="tag_manage"
            ></Script>

            <Script
              id="google-analytics"
              dangerouslySetInnerHTML={{
                __html: `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
      
        gtag('config', '${process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID}');
        `,
              }}
            ></Script>
          </>
        ) : null}
      </head>
      <body className={`font-sans antialiased bg-b-back`}>
        <NextIntlClientProvider messages={clientMessages}>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
