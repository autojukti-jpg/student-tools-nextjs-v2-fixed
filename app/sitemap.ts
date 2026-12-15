import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";

// output:"export" — route-ফাইল-গুলো static হতে হবে।
export const dynamic = "force-static";

/**
 * সব public পেজের URL. Login/account/reset-এর মতো auth-গেট-ওয়ালা পেজ
 * exclude করা — bot-দের কাছে নেই। lastModified একটাই constant রাখছি,
 * কারণ output:"export" (static) হলে build-এ generated হয়।
 */

const PAGES: { path: string; priority: number; changefreq: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "/", priority: 1, changefreq: "weekly" },
  { path: "/about/", priority: 0.6, changefreq: "monthly" },
  { path: "/contact/", priority: 0.5, changefreq: "monthly" },
  { path: "/privacy/", priority: 0.3, changefreq: "yearly" },
  { path: "/terms/", priority: 0.3, changefreq: "yearly" },

  // টুল পেজ
  { path: "/jobs/", priority: 0.9, changefreq: "daily" },
  { path: "/feed/", priority: 0.8, changefreq: "daily" },
  { path: "/scholarships/", priority: 0.8, changefreq: "weekly" },
  { path: "/scholarship-alerts/", priority: 0.7, changefreq: "weekly" },
  { path: "/courses/", priority: 0.7, changefreq: "weekly" },
  { path: "/books/", priority: 0.7, changefreq: "monthly" },
  { path: "/routine/", priority: 0.7, changefreq: "weekly" },
  { path: "/search/", priority: 0.4, changefreq: "weekly" },
  { path: "/cv-maker/", priority: 0.8, changefreq: "weekly" },
  { path: "/cv-analyzer/", priority: 0.7, changefreq: "weekly" },
  { path: "/job-exam/", priority: 0.8, changefreq: "weekly" },
  { path: "/mock-test/", priority: 0.7, changefreq: "weekly" },
  { path: "/ssc-hsc-mcq/", priority: 0.8, changefreq: "weekly" },

  // রেজাল্ট
  { path: "/result/", priority: 0.9, changefreq: "weekly" },
  { path: "/result/ssc-hsc/", priority: 0.9, changefreq: "weekly" },
  { path: "/result/diploma/", priority: 0.8, changefreq: "weekly" },
  { path: "/result/bsc/", priority: 0.8, changefreq: "weekly" },

  // CGPA
  { path: "/cgpa-calculator/", priority: 0.8, changefreq: "monthly" },
  { path: "/cgpa-calculator/bsc/", priority: 0.7, changefreq: "monthly" },
  { path: "/cgpa-calculator/diploma/", priority: 0.7, changefreq: "monthly" },
  { path: "/cgpa-calculator/diploma/2016/", priority: 0.6, changefreq: "yearly" },
  { path: "/cgpa-calculator/diploma/2022/", priority: 0.6, changefreq: "yearly" },

  // ভর্তি
  { path: "/admission/", priority: 0.8, changefreq: "weekly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => ({
    url: `${SITE_URL}${p.path}`,
    priority: p.priority,
    changeFrequency: p.changefreq,
  }));
}
