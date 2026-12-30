import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.sajangchance.com";

  return [
    { url: `${baseUrl}/kids-phone`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/phone/kids-watch-phone`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/corporate-phone`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/phone/lgu-moono3`, changeFrequency: "weekly", priority: 0.8 },
    {
      url: `${baseUrl}/phone/kt-sanrio-a18`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/phone/skt-zem-charmander`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    // 메인
    {
      url: `${baseUrl}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },

    // 카드단말기
    {
      url: `${baseUrl}/card-terminal`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },

    {
      url: `${baseUrl}/front2`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },

    {
      url: `${baseUrl}/front2-printer`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },

    {
      url: `${baseUrl}/front2-terminal2`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },

    {
      url: `${baseUrl}/wireless-rental`,
      changeFrequency: "weekly",
      priority: 0.9,
    },

    {
      url: `${baseUrl}/wireless`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },

    // 휴대폰
    {
      url: `${baseUrl}/phone`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },

    {
      url: `${baseUrl}/phone/a175`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },

    {
      url: `${baseUrl}/phone/a175-study`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },

    {
      url: `${baseUrl}/phone/m140`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },

    {
      url: `${baseUrl}/phone/aroot-a1`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];
}