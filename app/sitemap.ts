import type { MetadataRoute } from "next";

const SITE_URL = "https://www.fievmobility.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/fleet",
    "/business-solutions",
    "/partner-with-us",
    "/careers",
    "/blog",
    "/contact",
    "/faq",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.7,
  }));
}
