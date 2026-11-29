import type { Metadata } from "next";

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const siteOrigin = configuredSiteUrl
  ? new URL(configuredSiteUrl.endsWith("/") ? configuredSiteUrl : `${configuredSiteUrl}/`)
  : undefined;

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
  const canonicalUrl = siteOrigin ? new URL(path, siteOrigin) : undefined;
  const imageUrl = siteOrigin ? new URL(image, siteOrigin) : undefined;

  return {
    ...(siteOrigin ? { metadataBase: siteOrigin } : {}),
    title,
    description,
    ...(canonicalUrl ? { alternates: { canonical: canonicalUrl } } : {}),
    openGraph: {
      title,
      description,
      siteName: "VibeCoding",
      locale: "ko_KR",
      type: "website",
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
      ...(imageUrl
        ? {
            images: [
              {
                url: imageUrl,
                width: 1200,
                height: 630,
                alt: imageAlt,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(imageUrl ? { images: [imageUrl] } : {}),
    },
  };
}
