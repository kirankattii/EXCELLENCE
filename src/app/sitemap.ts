import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/data/blogs";
import { COURSE_PROGRAMS } from "@/data/courses";
import { SITE_URL } from "@/lib/seo";

const SITE_LAST_MODIFIED = new Date("2026-12-01");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/courses`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/enroll`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    // {
    //   url: `${SITE_URL}/why-us`,
    //   lastModified: SITE_LAST_MODIFIED,
    //   changeFrequency: "monthly",
    //   priority: 0.85,
    // },
    {
      url: `${SITE_URL}/blogs`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/gallery`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms-of-admission`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const courseRoutes: MetadataRoute.Sitemap = COURSE_PROGRAMS.map((course) => ({
    url: `${SITE_URL}/courses/${course.slug}`,
    lastModified: SITE_LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => {
    const parsedDate = new Date(post.publishedDate);
    return {
      url: `${SITE_URL}/blogs/${post.slug}`,
      lastModified: Number.isNaN(parsedDate.getTime())
        ? SITE_LAST_MODIFIED
        : parsedDate,
      changeFrequency: "monthly",
      priority: 0.75,
    };
  });

  return [...staticRoutes, ...courseRoutes, ...blogRoutes];
}
