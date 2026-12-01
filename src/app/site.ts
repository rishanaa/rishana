import type { Metadata } from "next";

export const siteUrl = "https://www.rishana.online";
export const siteName = "Rishana A M";

export function pageMetadata(path: string, title: string, description: string, image?: string): Metadata {
  const url = new URL(path, siteUrl).href;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName, url, title, description, images: image ? [new URL(image, siteUrl).href] : undefined },
    twitter: { card: image ? "summary_large_image" : "summary", title, description, images: image ? [new URL(image, siteUrl).href] : undefined },
  };
}
