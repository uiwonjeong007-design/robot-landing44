import type { Metadata } from "next";

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const siteUrl = configuredSiteUrl || "https://vibecoding.dev";
const siteOrigin = new URL(
  siteUrl.endsWith("/") ? siteUrl : `${siteUrl}/`,
);

interface SiteMetadataOptions {
  title: string;
  description: string;
  path: string;
  image: string;
  imageAlt: string;
}

export function createSiteMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
}: SiteMetadataOptions): Metadata {
  const canonicalUrl = new URL(path, siteOrigin);
  const imageUrl = new URL(image, siteOrigin);

  return {
    metadataBase: siteOrigin,
    title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title,
      description,
      siteName: "VibeCoding",
      locale: "ko_KR",
      type: "website",
      url: canonicalUrl,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}
