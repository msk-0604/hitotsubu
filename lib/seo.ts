import { Metadata } from "next";

const siteUrl = "https://hitotsubu12-demo.vercel.app";
const siteName = "一粒一粒";

export function buildMetadata({
  title,
  description,
  path = ""
}: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const fullTitle = `${title} | ${siteName}`;
  const url = `${siteUrl}${path}`;
  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: url
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName,
      locale: "ja_JP",
      type: "website"
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description
    }
  };
}

export function restaurantJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "一粒一粒",
    telephone: "06-0000-0000",
    servesCuisine: "和食",
    address: {
      "@type": "PostalAddress",
      streetAddress: "大阪府大阪市北区（ダミー）",
      addressCountry: "JP"
    },
    openingHours: ["Mo-Sa 17:00-23:00"],
    url: siteUrl
  };
}
