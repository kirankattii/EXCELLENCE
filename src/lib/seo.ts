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
  imageAlt = "Excellence Education Academy – Goa",
}: PageSeoOptions): Metadata {
  const canonicalPath = path === "/" ? "/" : path;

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
          width: 1200,
          height: 675,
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
