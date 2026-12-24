import type { Metadata } from "next";

export function productShareMetadata(
  title: string,
  description: string,
  path: `/${string}`,
): Pick<Metadata, "openGraph" | "twitter"> {
  const image = "/images/og-image1.png";

  return {
    openGraph: {
      title,
      description,
      url: new URL(path, "https://www.sajangchance.com"),
      siteName: "사장님찬스",
      locale: "ko_KR",
      type: "website",
      images: [{ url: image, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
