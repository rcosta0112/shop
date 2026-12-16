import type { MetadataRoute } from "next";

// Blocks known AI-training/scraping crawlers while leaving normal search-engine
// indexing (Googlebot, Bingbot, etc.) untouched so the store stays findable.
// This is advisory only — compliant crawlers honor it, non-compliant scrapers ignore it.
const AI_CRAWLER_USER_AGENTS = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  "CCBot",
  "Google-Extended",
  "Applebot-Extended",
  "Bytespider",
  "PerplexityBot",
  "Meta-ExternalAgent",
  "Meta-ExternalFetcher",
  "Diffbot",
  "Omgili",
  "Omgilibot",
  "Timpibot",
  "YouBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...AI_CRAWLER_USER_AGENTS.map((userAgent) => ({
        userAgent,
        disallow: "/",
      })),
    ],
    sitemap: "https://bakakaiju.com/sitemap.xml",
  };
}
