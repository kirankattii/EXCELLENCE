import type { Metadata } from "next";

export const SITE_URL = "https://exceleduacademy.com";
export const SITE_NAME = "Excellence Education Academy";
export const DEFAULT_OG_IMAGE = "/logo1.png";

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: string;
}

/**
 * Builds consistent page-level Metadata with canonical URL, OpenGraph, and Twitter tags.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  image = DEFAULT_OG_IMAGE,
  imageWidth,
  imageHeight,
  imageAlt = "Excellence Education Academy – Goa",
}: PageSeoOptions): Metadata {
  const canonicalPath = path === "/" ? "/" : path;
  const resolvedWidth = imageWidth ?? (image === DEFAULT_OG_IMAGE ? 800 : 1200);
  const resolvedHeight = imageHeight ?? (image === DEFAULT_OG_IMAGE ? 666 : 675);

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title,
      description,
      url: canonicalPath,
      siteName: SITE_NAME,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: image,
          width: resolvedWidth,
          height: resolvedHeight,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
