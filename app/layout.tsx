import "./globals.css";
import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "BirdBurger Games",
  description:
    "BirdBurger Games — indie studio. 3 game jams shipped, 1 mobile release, building toward our first big Steam launch.",
  openGraph: {
    title: "BirdBurger Games",
    description:
      "Indie studio: 3 jam games, 1 mobile release, and a Steam title in the works.",
    type: "website",
    images: ["/img/og-birdburger.jpg"],
  },
  themeColor: "#0b0d10",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <Script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-WCBV4T4H"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  );
}