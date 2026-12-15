#!/usr/bin/env node
/**
 * Fetch RSS/Atom feeds → write lib/feed-live.json
 * Run: node scripts/fetch-rss-feeds.cjs
 * GitHub Action runs this daily so the static site gets fresh news on deploy.
 *
 * No extra npm deps — pure Node fetch + lightweight XML parse.
 */

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const OUT_FILE = path.join(ROOT, "lib", "feed-live.json");
const ARCHIVE_TS = path.join(ROOT, "lib", "feed-data.ts");

/** @typedef {{ category: "ai"|"student"; title: string; summary: string; source: string; date: string; url: string; image?: string }} FeedItem */

const FEEDS = [
  // Student / BD education (Google News)
  {
    category: "student",
    source: "Google News · শিক্ষা",
    url: "https://news.google.com/rss/search?q=%E0%A6%B6%E0%A6%BF%E0%A6%95%E0%A7%8D%E0%A6%B7%E0%A6%BE+OR+SSC+OR+HSC+OR+%E0%A6%AD%E0%A6%B0%E0%A7%8D%E0%A6%A4%E0%A6%BF+OR+%E0%A6%AC%E0%A7%83%E0%A6%A4%E0%A7%8D%E0%A6%A4%E0%A6%BF+when:5d&hl=bn-BD&gl=BD&ceid=BD:bn",
  },
  {
    category: "student",
    source: "Google News · Education BD",
    url: "https://news.google.com/rss/search?q=Bangladesh+education+OR+admission+OR+scholarship+when:5d&hl=en-BD&gl=BD&ceid=BD:en",
  },
  // AI
  {
    category: "ai",
    source: "The Verge · AI",
    url: "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml",
  },
  {
    category: "ai",
    source: "WIRED · AI",
    url: "https://www.wired.com/feed/tag/ai/latest/rss",
  },
  {
    category: "ai",
    source: "Google News · AI",
    url: "https://news.google.com/rss/search?q=OpenAI+OR+Anthropic+OR+Grok+OR+%22artificial+intelligence%22+OR+ChatGPT+when:3d&hl=en-US&gl=US&ceid=US:en",
  },
];

const UA =
  "Mozilla/5.0 (compatible; StudentToolsFeedBot/1.0; +https://github.com/autojukti-jpg/student-tools-nextjs)";

// ---------- tiny XML helpers ----------
function decodeEntities(s) {
  return String(s || "")
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .trim();
}

function stripHtml(s) {
  return decodeEntities(s)
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tagText(block, tag) {
  // <tag>...</tag> or <tag><![CDATA[...]]></tag>
  const re = new RegExp(
    `<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`,
    "i",
  );
  const m = block.match(re);
  return m ? decodeEntities(m[1]) : "";
}

function attr(block, tag, attrName) {
  // <tag attr="..."> or <tag attr='...'>
  const re = new RegExp(
    `<${tag}[^>]*\\s${attrName}=["']([^"']+)["'][^>]*/?>`,
    "i",
  );
  const m = block.match(re);
  return m ? decodeEntities(m[1]) : "";
}

function allBlocks(xml, tag) {
  const re = new RegExp(`<${tag}(?:\\s[^>]*)?>[\\s\\S]*?<\\/${tag}>`, "gi");
  return xml.match(re) || [];
}

function toIsoDate(raw) {
  if (!raw) return null;
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return null;
  // Asia/Dhaka date string yyyy-mm-dd
  return d.toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" });
}

function pickImage(block) {
  // media:content, media:thumbnail, enclosure, img in description
  const media =
    attr(block, "media:content", "url") ||
    attr(block, "media:thumbnail", "url") ||
    attr(block, "enclosure", "url");
  if (media && /^https?:\/\//i.test(media)) return media;

  const desc =
    tagText(block, "description") ||
    tagText(block, "summary") ||
    tagText(block, "content") ||
    tagText(block, "content:encoded");
  const img = desc.match(/<img[^>]+src=["']([^"']+)["']/i);
  if (img && /^https?:\/\//i.test(img[1])) return img[1];
  return undefined;
}

function parseRssOrAtom(xml, feedMeta) {
  /** @type {FeedItem[]} */
  const items = [];

  // RSS 2.0 <item>
  const rssItems = allBlocks(xml, "item");
  for (const block of rssItems) {
    let title = stripHtml(tagText(block, "title"));
    let link =
      tagText(block, "link") ||
      attr(block, "link", "href") ||
      tagText(block, "guid");
    // Google News often wraps real URL in their redirect — keep as-is
    link = stripHtml(link).split(/\s/)[0];
    if (!title || !link || !/^https?:\/\//i.test(link)) continue;

    // Source name from Google News title "Headline - Publisher"
    let source = feedMeta.source;
    const dash = title.lastIndexOf(" - ");
    if (feedMeta.source.startsWith("Google News") && dash > 10) {
      source = title.slice(dash + 3).trim() || source;
      title = title.slice(0, dash).trim();
    }

    const summary = stripHtml(
      tagText(block, "description") || tagText(block, "summary") || "",
    ).slice(0, 280);

    const date =
      toIsoDate(tagText(block, "pubDate")) ||
      toIsoDate(tagText(block, "dc:date")) ||
      toIsoDate(tagText(block, "published")) ||
      new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" });

    const image = pickImage(block);

    items.push({
      category: feedMeta.category,
      title,
      summary: summary || title,
      source,
      date,
      url: link,
      ...(image ? { image } : {}),
    });
  }

  // Atom <entry>
  const atomEntries = allBlocks(xml, "entry");
  for (const block of atomEntries) {
    let title = stripHtml(tagText(block, "title"));
    let link =
      attr(block, "link", "href") ||
      tagText(block, "id") ||
      tagText(block, "link");
    link = stripHtml(link).split(/\s/)[0];
    if (!title || !link || !/^https?:\/\//i.test(link)) continue;

    const summary = stripHtml(
      tagText(block, "summary") || tagText(block, "content") || "",
    ).slice(0, 280);

    const date =
      toIsoDate(tagText(block, "published")) ||
      toIsoDate(tagText(block, "updated")) ||
      new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" });

    const image = pickImage(block);

    items.push({
      category: feedMeta.category,
      title,
      summary: summary || title,
      source: feedMeta.source,
      date,
      url: link,
      ...(image ? { image } : {}),
    });
  }

  return items;
}

async function fetchFeed(feed) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 20000);
  try {
    const res = await fetch(feed.url, {
      headers: {
        "User-Agent": UA,
        Accept: "application/rss+xml, application/atom+xml, application/xml, text/xml, */*",
      },
      signal: ctrl.signal,
      redirect: "follow",
    });
    if (!res.ok) {
      console.warn(`[skip] ${feed.source}: HTTP ${res.status}`);
      return [];
    }
    const text = await res.text();
    if (!text.includes("<item") && !text.includes("<entry")) {
      console.warn(`[skip] ${feed.source}: not RSS/Atom (${text.slice(0, 80).replace(/\s+/g, " ")})`);
      return [];
    }
    const items = parseRssOrAtom(text, feed);
    console.log(`[ok]   ${feed.source}: ${items.length} items`);
    return items;
  } catch (e) {
    console.warn(`[fail] ${feed.source}: ${e.message || e}`);
    return [];
  } finally {
    clearTimeout(t);
  }
}

function loadArchiveUrls() {
  try {
    const src = fs.readFileSync(ARCHIVE_TS, "utf8");
    const urls = new Set();
    const re = /url:\s*"([^"]+)"/g;
    let m;
    while ((m = re.exec(src))) urls.add(m[1]);
    return urls;
  } catch {
    return new Set();
  }
}

function normalizeUrl(u) {
  try {
    const x = new URL(u);
    // strip tracking
    x.searchParams.delete("utm_source");
    x.searchParams.delete("utm_medium");
    x.searchParams.delete("utm_campaign");
    x.hash = "";
    return x.toString();
  } catch {
    return u;
  }
}

async function main() {
  console.log("Fetching RSS/Atom feeds…\n");
  const batches = await Promise.all(FEEDS.map(fetchFeed));
  /** @type {FeedItem[]} */
  let all = batches.flat();

  // Dedupe by normalized URL
  const seen = new Set();
  const archive = loadArchiveUrls();
  const unique = [];
  for (const it of all) {
    const key = normalizeUrl(it.url);
    if (seen.has(key) || archive.has(it.url) || archive.has(key)) continue;
    seen.add(key);
    unique.push(it);
  }

  // Newest first
  unique.sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));

  // Cap live list so file stays small
  const live = unique.slice(0, 80);

  // Safeguard: if every feed failed, keep the previous live file.
  if (live.length === 0) {
    console.warn("No live items fetched — keeping existing lib/feed-live.json");
    return;
  }

  const payload = {
    fetchedAt: new Date().toISOString(),
    count: live.length,
    items: live,
  };

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(OUT_FILE, JSON.stringify(payload, null, 2), "utf8");
  console.log(`\nWrote ${live.length} live items → ${path.relative(ROOT, OUT_FILE)}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
