#!/usr/bin/env node
/**
 * Fetch RSS/Atom feeds → write lib/feed-live.json
 * Run: node scripts/fetch-rss-feeds.cjs
 *      node scripts/fetch-rss-feeds.cjs --images-only   (শুধু বর্তমান feed-live.json-এর ছবি পূরণ)
 * GitHub Action runs this daily so the static site gets fresh news on deploy.
 *
 * ছবি বাধ্যতামূলক: প্রতিটা খবরে আর্টিকেলের নিজের ছবি (RSS media/enclosure,
 * না থাকলে আর্টিকেল পেজের og:image) থাকতেই হবে। ছবি https হতে হবে এবং
 * লোড হয় কিনা যাচাই করে তবেই রাখা হয়। যাচাই করা ছবি না পেলে ওই খবর
 * Feed-এ ঢোকে না — ছবিহীন কার্ড দেখানো হয় না।
 *
 * No extra npm deps — pure Node fetch + lightweight XML parse.
 */

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const OUT_FILE = path.join(ROOT, "lib", "feed-live.json");
const ARCHIVE_TS = path.join(ROOT, "lib", "feed-data.ts");

/** @typedef {{ category: "ai"|"student"; title: string; summary: string; source: string; date: string; datetime?: string; url: string; image?: string }} FeedItem */

const STUDENT_RE =
  /শিক্ষা|শিক্ষার্থী|শিক্ষক|স্কুল|কলেজ|বিশ্ববিদ্যালয়|ভর্তি|বৃত্তি|উপবৃত্তি|পরীক্ষা|মাদ্রাসা|পাঠ্যবই|এসএসসি|এইচএসসি|\bSSC\b|\bHSC\b|education|admission|scholarship|university|students?\b|school|college|teacher|exam/i;
const AI_RE =
  /\bAI\b|artificial intelligence|ChatGPT|OpenAI|Anthropic|Gemini|Claude|machine learning|\bLLM\b|chatbot|robot/i;

const FEEDS = [
  // ---- Student / BD education: সরাসরি প্রকাশকের RSS (আসল আর্টিকেল লিংক + ছবি পাওয়া যায়) ----
  { category: "student", source: "শিক্ষা সংবাদ", url: "https://shikshasangbad.com/feed/" },
  { category: "student", source: "Educations BD", url: "https://educations.bd/feed/" },
  { category: "student", source: "প্রথম আলো", url: "https://www.prothomalo.com/feed", filter: STUDENT_RE },
  { category: "student", source: "The Daily Star", url: "https://www.thedailystar.net/frontpage/rss.xml", filter: STUDENT_RE },
  { category: "student", source: "Dhaka Tribune", url: "https://www.dhakatribune.com/feed/", filter: STUDENT_RE },
  { category: "student", source: "The Business Standard", url: "https://www.tbsnews.net/rss.xml", filter: STUDENT_RE },
  { category: "student", source: "বাংলা ট্রিবিউন", url: "https://www.banglatribune.com/feed/", filter: STUDENT_RE },
  { category: "student", source: "দেশ রূপান্তর", url: "https://www.deshrupantor.com/feed/", filter: STUDENT_RE },
  // ---- Student / BD education (Google News — ছবি বের করা গেলেই রাখা হবে) ----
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
  // ---- AI: সরাসরি প্রকাশকের RSS ----
  { category: "ai", source: "The Verge · AI", url: "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml" },
  { category: "ai", source: "WIRED · AI", url: "https://www.wired.com/feed/tag/ai/latest/rss" },
  { category: "ai", source: "ZDNet · AI", url: "https://www.zdnet.com/topic/artificial-intelligence/rss.xml" },
  { category: "ai", source: "MIT Technology Review", url: "https://www.technologyreview.com/topic/artificial-intelligence/feed/" },
  { category: "ai", source: "The Decoder", url: "https://the-decoder.com/feed/" },
  { category: "ai", source: "Engadget", url: "https://www.engadget.com/rss.xml", filter: AI_RE },
  { category: "ai", source: "Ars Technica", url: "https://feeds.arstechnica.com/arstechnica/technology-lab", filter: AI_RE },
  { category: "ai", source: "TechCrunch · AI", url: "https://techcrunch.com/category/artificial-intelligence/feed/" },
  // ---- AI (Google News — ছবি বের করা গেলেই রাখা হবে) ----
  {
    category: "ai",
    source: "Google News · AI",
    url: "https://news.google.com/rss/search?q=OpenAI+OR+Anthropic+OR+Grok+OR+%22artificial+intelligence%22+OR+ChatGPT+when:3d&hl=en-US&gl=US&ceid=US:en",
  },
];

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/129.0.0.0 Safari/537.36";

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
    .replace(/&nbsp;/g, " ")
    .trim();
}

function stripHtml(s) {
  return decodeEntities(s)
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tagText(block, tag) {
  const re = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, "i");
  const m = block.match(re);
  return m ? decodeEntities(m[1]) : "";
}

function attr(block, tag, attrName) {
  const re = new RegExp(`<${tag}[^>]*\\s${attrName}=["']([^"']+)["'][^>]*/?>`, "i");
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
  return d.toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" });
}

/** RSS pubDate-এর পুরো সময় ISO আকারে (সাজানো + কার্ডে সময় দেখানোর জন্য)। */
function toIsoDateTime(raw) {
  if (!raw) return undefined;
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return undefined;
  return d.toISOString();
}

/** সাজানোর সময়: datetime থাকলে সেটা, না থাকলে ওই দিনের শুরু (ঢাকা)। */
function sortTime(it) {
  const t = it.datetime ? Date.parse(it.datetime) : NaN;
  return Number.isNaN(t) ? Date.parse(`${it.date}T00:00:00+06:00`) : t;
}

function pickImage(block) {
  // media:content / media:thumbnail / enclosure / description-এর img
  const media =
    attr(block, "media:content", "url") ||
    attr(block, "media:thumbnail", "url") ||
    attr(block, "enclosure", "url");
  if (media && /^https?:\/\//i.test(media) && !/\.mp[34](\?|$)/i.test(media)) return media;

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
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" });

  for (const block of allBlocks(xml, "item")) {
    let title = stripHtml(tagText(block, "title"));
    let link = tagText(block, "link") || attr(block, "link", "href") || tagText(block, "guid");
    link = stripHtml(link).split(/\s/)[0];
    if (!title || !link || !/^https?:\/\//i.test(link)) continue;

    let source = feedMeta.source;
    const dash = title.lastIndexOf(" - ");
    if (feedMeta.source.startsWith("Google News") && dash > 10) {
      source = title.slice(dash + 3).trim() || source;
      title = title.slice(0, dash).trim();
    }

    const summary = stripHtml(tagText(block, "description") || tagText(block, "summary") || "").slice(0, 280);
    if (feedMeta.filter && !feedMeta.filter.test(`${title} ${summary}`)) continue;

    const datetime =
      toIsoDateTime(tagText(block, "pubDate")) || toIsoDateTime(tagText(block, "dc:date")) ||
      toIsoDateTime(tagText(block, "published"));
    const date = (datetime && toIsoDate(datetime)) || today;
    const image = pickImage(block);
    items.push({
      category: feedMeta.category, title, summary: summary || title, source, date,
      ...(datetime ? { datetime } : {}), url: link,
      ...(image ? { image } : {}),
    });
  }

  for (const block of allBlocks(xml, "entry")) {
    let title = stripHtml(tagText(block, "title"));
    let link = attr(block, "link", "href") || tagText(block, "id") || tagText(block, "link");
    link = stripHtml(link).split(/\s/)[0];
    if (!title || !link || !/^https?:\/\//i.test(link)) continue;

    const summary = stripHtml(tagText(block, "summary") || tagText(block, "content") || "").slice(0, 280);
    if (feedMeta.filter && !feedMeta.filter.test(`${title} ${summary}`)) continue;

    const datetime =
      toIsoDateTime(tagText(block, "published")) || toIsoDateTime(tagText(block, "updated"));
    const date = (datetime && toIsoDate(datetime)) || today;
    const image = pickImage(block);
    items.push({
      category: feedMeta.category, title, summary: summary || title, source: feedMeta.source, date,
      ...(datetime ? { datetime } : {}), url: link,
      ...(image ? { image } : {}),
    });
  }

  return items;
}

// ---------- fetch helpers ----------
async function fetchWithTimeout(url, opts = {}, ms = 15000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, {
      redirect: "follow",
      ...opts,
      headers: { "User-Agent": UA, ...(opts.headers || {}) },
      signal: ctrl.signal,
    });
  } finally {
    clearTimeout(t);
  }
}

async function fetchText(url, ms = 15000, maxBytes = 700_000) {
  const res = await fetchWithTimeout(url, { headers: { Accept: "text/html,application/xhtml+xml,*/*" } }, ms);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  return { text: buf.subarray(0, maxBytes).toString("utf8"), finalUrl: res.url || url };
}

/** ছবির URL যাচাই: https হতে হবে, সত্যিই ছবি লোড হতে হবে (no-referrer-এ, সাইট যেভাবে দেখায়)। */
async function verifyImage(rawUrl) {
  if (!rawUrl) return null;
  let u = decodeEntities(String(rawUrl)).trim();
  if (u.startsWith("//")) u = "https:" + u;
  if (/^http:\/\//i.test(u)) u = "https://" + u.slice(7); // http ছবি https সাইটে আটকে যায়
  if (!/^https:\/\//i.test(u)) return null;
  if (/\.(svg|ico)(\?|#|$)/i.test(u)) return null;
  // Google News-এর নিজের generic ছবি / favicon আকারের ছবি নয়
  if (/lh3\.googleusercontent\.com\/J6_coFbogxhRI9iM864NL_liGXvsQp2AupsKei7z0cNNfDvGUmWUy20nuUhkREQyrpY4bEeIBuc/.test(u)) return null;
  if (/=w(16|24|32|48|64)(-|$)/.test(u)) return null;
  try {
    let res = await fetchWithTimeout(u, { method: "HEAD", headers: { Referer: "" } }, 10000);
    if (!res.ok || !/^image\//i.test(res.headers.get("content-type") || "")) {
      res = await fetchWithTimeout(u, { headers: { Range: "bytes=0-2047", Referer: "" } }, 10000);
      try { await res.body?.cancel(); } catch {}
    }
    if (!res.ok && res.status !== 206) return null;
    if (!/^image\//i.test(res.headers.get("content-type") || "")) return null;
    const len = Number(res.headers.get("content-length") || 0);
    if (res.status === 200 && len > 0 && len < 3000) return null; // খুব ছোট = আইকন/লোগো হওয়ার সম্ভাবনা
    return u;
  } catch {
    return null;
  }
}

/** আর্টিকেল পেজের HTML থেকে og:image / twitter:image / বড় ছবি বের করা। */
function extractArticleImage(html, baseUrl) {
  const candidates = [];
  const metaRe = /<meta[^>]+(?:property|name)=["'](og:image(?::secure_url)?|twitter:image(?::src)?)["'][^>]*>/gi;
  let m;
  while ((m = metaRe.exec(html))) {
    const c = m[0].match(/content=["']([^"']+)["']/i);
    if (c) candidates.push(c[1]);
  }
  const linkImg = html.match(/<link[^>]+rel=["']image_src["'][^>]+href=["']([^"']+)["']/i);
  if (linkImg) candidates.push(linkImg[1]);

  // og না থাকলে পেজের বড় <img> (লোগো/আইকন/অ্যাভাটার বাদ)
  if (candidates.length === 0) {
    const imgRe = /<img[^>]+>/gi;
    while ((m = imgRe.exec(html)) && candidates.length < 6) {
      const tag = m[0];
      const src = (tag.match(/\ssrc=["']([^"']+)["']/i) || [])[1];
      if (!src || !/^https?:|^\/\//i.test(src)) continue;
      if (/logo|icon|avatar|sprite|placeholder|favicon|badge|button/i.test(src)) continue;
      const w = Number((tag.match(/\swidth=["']?(\d+)/i) || [])[1] || 0);
      if (w && w < 300) continue;
      candidates.push(src);
    }
  }

  return candidates
    .map((c) => {
      try { return new URL(decodeEntities(c), baseUrl).toString(); } catch { return null; }
    })
    .filter(Boolean);
}

/** Google News লিংক থেকে আসল আর্টিকেল URL বের করার চেষ্টা (batchexecute decode)। */
async function resolveGoogleNewsUrl(url) {
  try {
    const { text } = await fetchText(url, 15000, 900_000);
    const sg = (text.match(/data-n-a-sg="([^"]+)"/) || [])[1];
    const ts = (text.match(/data-n-a-ts="([^"]+)"/) || [])[1];
    const art = (url.split("/articles/")[1] || "").split("?")[0];
    if (!sg || !ts || !art) return null;
    const inner = JSON.stringify([
      "garturlreq",
      [["en-US", "US", ["FINANCE_TOP_INDICES", "WEB_TEST_1_0_0"], null, null, 1, 1, "US:en", null, 180, null, null, null, null, null, 0, null, null, [1608992183, 723341000]], "en-US", "US", 1, [2, 3, 4, 8], 1, 0, "655000234", 0, 0, null, 0],
      art, Number(ts), sg,
    ]);
    const payload = JSON.stringify([[["Fbv4je", inner, null, "generic"]]]);
    const res = await fetchWithTimeout(
      "https://news.google.com/_/DotsSplashUi/data/batchexecute?rpcids=Fbv4je",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
        body: new URLSearchParams({ "f.req": payload }).toString(),
      },
      15000,
    );
    if (!res.ok) return null;
    const body = await res.text();
    const m = body.match(/garturlres\\",\\"(https?:[^"\\]+)/) || body.match(/"(https?:\/\/[^"]+)"/);
    return m ? m[1].replace(/\\u003d/g, "=").replace(/\\\//g, "/") : null;
  } catch {
    return null;
  }
}

/** একটা খবরের ছবি নিশ্চিত করা: RSS ছবি → আর্টিকেলের og:image। যাচাই পাস করলেই রাখা হয়। */
async function ensureImage(item) {
  const fromFeed = await verifyImage(item.image);
  if (fromFeed) return fromFeed;

  let articleUrl = item.url;
  if (/news\.google\.com/.test(articleUrl)) {
    articleUrl = await resolveGoogleNewsUrl(articleUrl);
    if (!articleUrl) return null;
  }
  try {
    const { text, finalUrl } = await fetchText(articleUrl);
    for (const cand of extractArticleImage(text, finalUrl)) {
      const ok = await verifyImage(cand);
      if (ok) return ok;
    }
  } catch {}
  return null;
}

async function pool(items, size, fn) {
  const out = new Array(items.length);
  let i = 0;
  await Promise.all(
    Array.from({ length: Math.min(size, items.length) }, async () => {
      while (i < items.length) {
        const idx = i++;
        out[idx] = await fn(items[idx], idx);
      }
    }),
  );
  return out;
}

// ---------- feed fetch ----------
async function fetchFeed(feed) {
  try {
    const res = await fetchWithTimeout(feed.url, {
      headers: { Accept: "application/rss+xml, application/atom+xml, application/xml, text/xml, */*" },
    }, 20000);
    if (!res.ok) {
      console.warn(`[skip] ${feed.source}: HTTP ${res.status}`);
      return [];
    }
    const text = await res.text();
    if (!text.includes("<item") && !text.includes("<entry")) {
      console.warn(`[skip] ${feed.source}: not RSS/Atom`);
      return [];
    }
    const items = parseRssOrAtom(text, feed);
    console.log(`[ok]   ${feed.source}: ${items.length} items`);
    return items;
  } catch (e) {
    console.warn(`[fail] ${feed.source}: ${e.message || e}`);
    return [];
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

function loadPreviousLive() {
  try {
    const data = JSON.parse(fs.readFileSync(OUT_FILE, "utf8"));
    return Array.isArray(data.items) ? data.items : [];
  } catch {
    return [];
  }
}

function normalizeUrl(u) {
  try {
    const x = new URL(u);
    x.searchParams.delete("utm_source");
    x.searchParams.delete("utm_medium");
    x.searchParams.delete("utm_campaign");
    x.hash = "";
    return x.toString();
  } catch {
    return u;
  }
}

async function enrichAll(items, prevByUrl) {
  let withImage = 0;
  const results = await pool(items, 6, async (it) => {
    const prev = prevByUrl.get(normalizeUrl(it.url));
    const image = (prev && (await verifyImage(prev.image))) || (await ensureImage(it));
    if (image) withImage++;
    const datetime = it.datetime || (prev && prev.datetime) || undefined;
    return { ...it, ...(datetime ? { datetime } : {}), image: image || undefined };
  });
  console.log(`ছবি: ${withImage}/${items.length}টা খবরে যাচাই করা ছবি পাওয়া গেছে`);
  return results;
}

async function main() {
  const imagesOnly = process.argv.includes("--images-only");
  const previous = loadPreviousLive();
  const prevByUrl = new Map(previous.map((it) => [normalizeUrl(it.url), it]));

  if (imagesOnly) {
    console.log(`বর্তমান ${previous.length}টা লাইভ খবরের ছবি পূরণ করা হচ্ছে…`);
    const enriched = await enrichAll(previous, new Map());
    const missing = enriched.filter((it) => !it.image);
    for (const it of missing) console.warn(`[ছবি নেই] ${it.source}: ${it.title.slice(0, 70)}`);
    fs.writeFileSync(
      OUT_FILE,
      JSON.stringify({ fetchedAt: new Date().toISOString(), count: enriched.length, items: enriched }, null, 2),
      "utf8",
    );
    console.log(`লেখা হয়েছে: ${enriched.length}টা, ছবিসহ ${enriched.length - missing.length}টা`);
    return;
  }

  console.log("Fetching RSS/Atom feeds…\n");
  const batches = await Promise.all(FEEDS.map(fetchFeed));
  let all = batches.flat();

  const seen = new Set();
  const seenTitle = new Set();
  const archive = loadArchiveUrls();
  const unique = [];
  for (const it of all) {
    const key = normalizeUrl(it.url);
    const tKey = it.title.toLowerCase().replace(/\s+/g, " ").trim();
    if (seen.has(key) || seenTitle.has(tKey) || archive.has(it.url) || archive.has(key)) continue;
    seen.add(key);
    seenTitle.add(tKey);
    unique.push(it);
  }
  unique.sort((a, b) => sortTime(b) - sortTime(a)); // সঠিক সময় অনুযায়ী, নতুন আগে

  // শুধু গত ৭ দিনের খবর (পুরনো পোস্ট Feed-এ নয়)
  const cutoff = new Date(Date.now() - 7 * 86_400_000).toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" });
  const fresh = unique.filter((it) => it.date >= cutoff);

  // ছবি যাচাইয়ের আগে প্রার্থী সীমিত রাখা: সরাসরি লিংক আগে (ছবি পাওয়ার সম্ভাবনা বেশি),
  // Google News লিংক পরে — প্রতি ক্যাটাগরিতে সর্বোচ্চ ৭০টা
  const candidates = [];
  for (const cat of ["student", "ai"]) {
    const inCat = fresh.filter((it) => it.category === cat);
    const direct = inCat.filter((it) => !/news\.google\.com/.test(it.url));
    const google = inCat.filter((it) => /news\.google\.com/.test(it.url));
    candidates.push(...direct.slice(0, 60), ...google.slice(0, 20));
  }

  // ছবি বাধ্যতামূলক — সবার ছবি যাচাই করে, ছবিহীন খবর বাদ
  const enriched = await enrichAll(candidates, prevByUrl);
  const withImages = enriched.filter((it) => it.image);
  const dropped = enriched.length - withImages.length;
  if (dropped) console.log(`ছবি না পাওয়ায় বাদ: ${dropped}টা খবর`);

  // AI + Student দুটোই যাতে থাকে: প্রতি ক্যাটাগরি সর্বোচ্চ ৪০, মোট সর্বোচ্চ ৮০
  const pick = (cat, n) => withImages.filter((it) => it.category === cat).slice(0, n);
  let live = [...pick("student", 40), ...pick("ai", 40)];
  if (live.length < 80) {
    const rest = withImages.filter((it) => !live.includes(it));
    live = [...live, ...rest.slice(0, 80 - live.length)];
  }
  live.sort((a, b) => sortTime(b) - sortTime(a)); // সঠিক সময় অনুযায়ী, নতুন আগে

  if (live.length === 0) {
    console.warn("No live items with images — keeping existing lib/feed-live.json");
    return;
  }

  const payload = { fetchedAt: new Date().toISOString(), count: live.length, items: live };
  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(OUT_FILE, JSON.stringify(payload, null, 2), "utf8");
  const ai = live.filter((i) => i.category === "ai").length;
  console.log(`\nWrote ${live.length} live items (AI ${ai} + Student ${live.length - ai}, সবগুলোতে ছবি) → ${path.relative(ROOT, OUT_FILE)}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
