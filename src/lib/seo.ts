import { SITE_NAME, SITE_URL } from "@/lib/site-content";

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
  const ogImageUrl = options.ogImage
    ? options.ogImage.startsWith("http")
      ? options.ogImage
      : `${SITE_URL}${options.ogImage}`
    : undefined;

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
      ...(ogImageUrl ? [{ property: "og:image", content: ogImageUrl }] : []),
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      ...(ogImageUrl ? [{ name: "twitter:image", content: ogImageUrl }] : []),
    ],
    links: [{ rel: "canonical", href: canonicalUrl }],
  };
}
