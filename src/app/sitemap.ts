import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { bookingCourses } from "@/data/booking-courses";
import { site } from "@/data/site";
import { tier1 } from "@/data/destinations";
import { catalogCountries } from "@/data/catalog";
import { aboutLinks } from "@/data/about";
import { publishedProducts } from "@/data/products";
import { sagaSakura } from "@/data/saga-sakura";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.domain;
  const now = new Date(site.contentUpdatedISO + "T00:00:00+09:00");
  const pages = ["/", "/booking/", "/domestic/", "/overseas/", "/products/", "/seasons/", "/promotion/", "/about/", ...aboutLinks.map(page => page.href), "/faq/", "/terms/", "/privacy/"];
  return [
    ...pages.map((p) => ({
      url: `${base}${p}`.replace(/([^:])\/\//g, "$1/"),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: p === "/" ? 1 : p === "/domestic/" || p === "/overseas/" ? 0.9 : 0.6,
    })),
    ...bookingCourses.map(c => ({ url: `${base}/booking/${c.slug}/`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.8, images: [`${base}${c.photos[0].src}`] })),
    ...catalogCountries.map(c => ({ url: `${base}/products/country/${c.slug}/`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...publishedProducts.map((p) => ({
      url: `${base}/products/${p.slug}/`,
      lastModified: new Date((p.updatedAt ?? p.postedAt) + "T00:00:00+09:00"),
      changeFrequency: "weekly" as const,
      priority: 0.8,
      images: p.slug === sagaSakura.slug
        ? [p.thumb, sagaSakura.poster.src, ...sagaSakura.courses.flatMap(course => course.original ? [course.original] : [])].map(image => `${base}${image}`)
        : [`${base}${p.thumb}`],
    })),
    ...tier1.map((d) => ({
      url: `${base}/overseas/${d.slug}/`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
