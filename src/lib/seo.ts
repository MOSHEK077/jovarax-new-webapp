import { BRAND_ASSETS, SITE_NAME, SITE_URL } from "@/lib/site-content";

type PageHeadOptions = {
  ogImage?: string;
};

export function createPageHead(
  title: string,
  description: string,
  path: string,
  options: PageHeadOptions = {},
) {
  const canonicalUrl = `${SITE_URL}${path === "/" ? "/" : path}`;
  const resolvedOgImage = options.ogImage ?? BRAND_ASSETS.ogImage;
  const ogImageUrl = resolvedOgImage.startsWith("http")
    ? resolvedOgImage
    : `${SITE_URL}${resolvedOgImage}`;

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonicalUrl },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:locale", content: "en_US" },
      { property: "og:image", content: ogImageUrl },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: `${SITE_NAME} official logo` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: ogImageUrl },
    ],
    links: [{ rel: "canonical", href: canonicalUrl }],
  };
}
