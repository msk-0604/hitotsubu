import type { Metadata } from "next";
import Script from "next/script";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import { buildMetadata, restaurantJsonLd } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = buildMetadata({
  title: "静かに味わう、大人の和食",
  description:
    "大阪の和食店「一粒一粒」の公式サイト。素材と火入れにこだわった一皿を、静かな空間でお楽しみください。",
  path: "/"
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = restaurantJsonLd();

  return (
    <html lang="ja">
      <body className="font-sans">
        <Header />
        <main>{children}</main>
        <Footer />
        <MobileCtaBar />
        <Script id="restaurant-jsonld" type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </Script>
      </body>
    </html>
  );
}
