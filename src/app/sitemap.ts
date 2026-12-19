import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/data/posts";

export const dynamic = "force-static";

const SITE_URL = "https://www.balatemple.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about-temple",
    "/koti-archana",
    "/events",
    "/gallery",
    "/newsroom",
    "/contact-us",
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
  }));

  const postRoutes = BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}/newsroom/${post.slug}`,
    lastModified: new Date(`${post.updatedAt}T00:00:00Z`),
  }));

  return [...staticRoutes, ...postRoutes];
}
