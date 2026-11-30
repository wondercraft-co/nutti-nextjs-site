import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";
import { Bricolage_Grotesque } from "next/font/google";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/utils/seo";

const display = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  axes: ["opsz", "wdth"],
  variable: "--font-bricolage",
  display: "swap",
});

// Fallback for routes without their own metadata (404). Pages use pageMetadata().
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Nutti | Cremas de nueces 100% naturales",
  description: "Cremas de nueces 100% naturales: sin sal, sin azúcar, sin conservantes ni aceites añadidos.",
  openGraph: { siteName: SITE_NAME, locale: "es_CO", type: "website", images: [DEFAULT_OG_IMAGE] },
  twitter: { card: "summary_large_image", images: [DEFAULT_OG_IMAGE.url] },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={display.variable}>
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
      <body className={`font-sans antialiased bg-b-back`}>{children}</body>
    </html>
  );
}
