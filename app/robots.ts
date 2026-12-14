import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";

// output:"export" — route-ফাইল-গুলো static হতে হবে।
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/login/", "/account/", "/reset-password/", "/admin/"],
      },
      // AI সার্চ/উত্তর ইঞ্জিনগুলোকে স্পষ্ট অনুমতি (AEO/GEO) — একই disallow।
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-User",
          "PerplexityBot",
          "Perplexity-User",
          "Google-Extended",
          "CCBot",
          "Applebot-Extended",
          "meta-externalagent",
        ],
        allow: "/",
        disallow: ["/login/", "/account/", "/reset-password/", "/admin/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
