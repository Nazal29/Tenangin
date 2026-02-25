import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/content",
    "/contact",
    "/help/emergency",
    "/login",
    "/register",
    "/dashboard",
    "/mood",
    "/tests",
    "/content/articles",
    "/content/videos",
    "/quests",
    "/chat",
    "/community",
  ];

  return routes.map((route) => ({
    url: `http://localhost:3000${route}`,
    lastModified: new Date(),
  }));
}


