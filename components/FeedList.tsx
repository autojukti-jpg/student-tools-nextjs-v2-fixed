"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { getAllFeedItems, feedFetchedAt, type FeedItem } from "@/lib/feed";
import { BASE_PATH } from "@/lib/config";

const PAGE_SIZE = 10;

const bnNum = (n: number) => n.toLocaleString("bn-BD", { useGrouping: false });

/** ঢাকার সময়ে "সকাল ১১:০৫" আকারে ঘণ্টা:মিনিট। */
function dhakaClock(d: Date): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dhaka", hour: "2-digit", minute: "2-digit", hour12: false,
  }).formatToParts(d);
  const h24 = Number(parts.find((x) => x.type === "hour")?.value ?? 0) % 24;
  const min = Number(parts.find((x) => x.type === "minute")?.value ?? 0);
  const period =
    h24 >= 4 && h24 < 6 ? "ভোর" :
    h24 >= 6 && h24 < 12 ? "সকাল" :
    h24 >= 12 && h24 < 15 ? "দুপুর" :
    h24 >= 15 && h24 < 18 ? "বিকাল" :
    h24 >= 18 && h24 < 20 ? "সন্ধ্যা" : "রাত";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${period} ${bnNum(h12)}:${bnNum(min).padStart(2, "০")}`;
}

/** কার্ডের সময়: "আজ · সকাল ১১:০৫" / "গতকাল · রাত ৯:৩০" / "৩ দিন আগে · বিকাল ৪:১০"।
 *  আর্কাইভের পুরনো খবরে সময় না থাকলে শুধু দিন। */
function relativeTime(it: FeedItem): string {
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" });
  const diff = Math.round(
    (new Date(`${today}T00:00:00+06:00`).getTime() -
      new Date(`${it.date}T00:00:00+06:00`).getTime()) / 86_400_000,
  );
  const day = diff <= 0 ? "আজ" : diff === 1 ? "গতকাল" : `${bnNum(diff)} দিন আগে`;
  if (!it.datetime) return day;
  const d = new Date(it.datetime);
  if (Number.isNaN(d.getTime())) return day;
  return `${day} · ${dhakaClock(d)}`;
}

/** সাজানোর সময়: datetime থাকলে সেটা, না থাকলে ওই দিনের শুরু (ঢাকা)। */
function sortTime(it: FeedItem): number {
  const t = it.datetime ? Date.parse(it.datetime) : NaN;
  return Number.isNaN(t) ? Date.parse(`${it.date}T00:00:00+06:00`) : t;
}

const SOURCE_COLORS = ["#006a4e", "#e53935", "#1e88e5", "#7b1fa2", "#ef6c00", "#0277bd", "#c2185b", "#1565c0", "#2e7d32", "#6a1b9a"];
const sourceColor = (name: string) =>
  SOURCE_COLORS[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % SOURCE_COLORS.length];
const sourceInitial = (name: string) =>
  name.replace(/[^A-Za-z\u0980-\u09FF]/g, "").slice(0, 2).toUpperCase() || "N";

function FeedCard({ it, isNew }: { it: FeedItem; isNew?: boolean }) {
  const [imgFailed, setImgFailed] = useState(false);
  const [liked, setLiked] = useState(false);
  const [copied, setCopied] = useState(false);
  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: it.title, url: it.url });
      else {
        await navigator.clipboard.writeText(it.url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch { /* বাতিল করলে কিছু নয় */ }
  };
  const ai = it.category === "ai";
  return (
    <article className="glass overflow-hidden rounded-[20px]">
      <a href={it.url} target="_blank" rel="noopener noreferrer" className="block">
        {it.image && !imgFailed ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={it.image} alt={it.title} loading="lazy" referrerPolicy="no-referrer" onError={() => setImgFailed(true)} className="block h-[210px] w-full bg-lavender-2 object-cover" />
        ) : (
          // ছবি লোড না হলে শুধু রঙিন গ্রেডিয়েন্ট — কোনো আইকন/রোবট নয়
          <div aria-hidden className={`h-[210px] w-full ${ai ? "bg-gradient-to-br from-[#1b0645] via-[#321080] to-[#6418C8]" : "bg-gradient-to-br from-[#0a1f3d] via-[#173B70] to-[#2E6BFF]"}`} />
        )}
      </a>
      <div className="px-3.5 pb-2.5 pt-3">
        <span className="mb-1.5 inline-block text-[11px] font-bold tracking-[0.3px] text-accent">
          {ai ? "AI News" : "Student News"}
        </span>
        {isNew ? (
          <span className="mb-1.5 ml-2 inline-block rounded-full bg-[#006a4e] px-2 py-0.5 align-middle text-[11px] font-bold text-white">
            নতুন
          </span>
        ) : null}
        <a href={it.url} target="_blank" rel="noopener noreferrer">
          <h3 className="line-clamp-3 text-[16px] font-bold leading-[1.45] text-navy">
            {it.title}
          </h3>
        </a>
        <div className="mt-2.5 flex items-center gap-2 text-[12.5px] text-muted">
          <span
            className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white"
            style={{ background: sourceColor(it.source) }}
          >
            {sourceInitial(it.source)}
          </span>
          <span className="min-w-0 truncate font-semibold text-navy/80">{it.source}</span>
          <span className="h-[3px] w-[3px] shrink-0 rounded-full bg-muted/50" />
          <span className="shrink-0">{relativeTime(it)}</span>
          <span className="ml-auto flex shrink-0 items-center gap-[18px] text-[16px] text-muted">
            <button type="button" aria-label="লাইক" onClick={() => setLiked(!liked)} className="leading-none">
              {liked ? "❤️" : "♡"}
            </button>
            <button type="button" aria-label="শেয়ার" onClick={share} className="leading-none">
              {copied ? "✓" : "↗"}
            </button>
          </span>
        </div>
      </div>
    </article>
  );
}

/**
 * সাইটের হালকা ল্যাভেন্ডার গ্লাস থিমে Discover-স্টাইল Feed — উপরে "News" হেডার +
 * গোল সার্চ বার, সার্চে লিখলেই সাজেশন + খবর ফিল্টার। আজকের খবর আগে,
 * স্ক্রল করলে গতকাল, তার আগের দিন — আর্কাইভের শেষ পর্যন্ত। প্রতিদিন
 * নতুন খবর যোগ হয়, আর্কাইভ বাড়তেই থাকে; পুরনো খবর repeat হয় না।
 */
/**
 * প্রতি ৫ সেকেন্ডে ব্রাউজার থেকে RSS চেক — খবর প্রকাশ হলেই পেজ রিলোড
 * ছাড়াই উপরে যোগ হয়। ১৬টা ফিড একসাথে নয়, ভাগ করে ঘুরিয়ে চেক হয়
 * (প্রতিবার ৪টা করে) — কোনো একটা সূত্র/proxy-তে চাপ পড়ে না, ব্লকও
 * হয় না, অথচ প্রতিটা ফিড ~২০ সেকেন্ডে একবার করে দেখা হয়। CORS proxy
 * দিয়ে সরাসরি প্রকাশকের RSS পড়া হয়; শুধু ছবিসহ খবরই যোগ হয় (ছবি
 * লোড হয় কিনা ব্রাউজারেই যাচাই করে), ডুপ্লিকেট বাদ।
 */
const BN_STUDENT_RE = /শিক্ষা|শিক্ষার্থী|শিক্ষক|স্কুল|কলেজ|বিশ্ববিদ্যালয়|ভর্তি|বৃত্তি|উপবৃত্তি|পরীক্ষা|মাদ্রাসা|এসএসসি|এইচএসসি/;
const EN_STUDENT_RE = /education|admission|scholarship|university|student|school|college|teacher|exam/i;
const AI_RE = /artificial intelligence|\bAI\b|ChatGPT|OpenAI|Anthropic|Gemini|LLM|machine learning/i;
const LIVE_FEEDS: { category: "ai" | "student"; source: string; url: string; filter?: RegExp }[] = [
  { category: "ai", source: "The Verge · AI", url: "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml" },
  { category: "ai", source: "WIRED · AI", url: "https://www.wired.com/feed/tag/ai/latest/rss" },
  { category: "ai", source: "TechCrunch · AI", url: "https://techcrunch.com/category/artificial-intelligence/feed/" },
  { category: "ai", source: "The Decoder", url: "https://the-decoder.com/feed/" },
  { category: "ai", source: "ZDNet · AI", url: "https://www.zdnet.com/topic/artificial-intelligence/rss.xml" },
  { category: "ai", source: "MIT Technology Review", url: "https://www.technologyreview.com/topic/artificial-intelligence/feed/" },
  { category: "ai", source: "Engadget", url: "https://www.engadget.com/rss.xml", filter: AI_RE },
  { category: "ai", source: "Ars Technica", url: "https://feeds.arstechnica.com/arstechnica/technology-lab", filter: AI_RE },
  { category: "student", source: "শিক্ষা সংবাদ", url: "https://shikshasangbad.com/feed/" },
  { category: "student", source: "Educations BD", url: "https://educations.bd/feed/" },
  { category: "student", source: "প্রথম আলো", url: "https://www.prothomalo.com/feed", filter: BN_STUDENT_RE },
  { category: "student", source: "দেশ রূপান্তর", url: "https://www.deshrupantor.com/feed/", filter: BN_STUDENT_RE },
  { category: "student", source: "বাংলা ট্রিবিউন", url: "https://www.banglatribune.com/feed/", filter: BN_STUDENT_RE },
  { category: "student", source: "Dhaka Tribune", url: "https://www.dhakatribune.com/feed/", filter: EN_STUDENT_RE },
  { category: "student", source: "The Daily Star", url: "https://www.thedailystar.net/frontpage/rss.xml", filter: EN_STUDENT_RE },
  { category: "student", source: "The Business Standard", url: "https://www.tbsnews.net/rss.xml", filter: EN_STUDENT_RE },
];

const CORS_PROXIES = [
  (u: string) => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`,
  (u: string) => `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(u)}`,
  (u: string) => `https://corsproxy.io/?url=${encodeURIComponent(u)}`,
];

let proxyCursor = 0;
async function fetchViaProxy(url: string): Promise<string | null> {
  // প্রতিবার আলাদা proxy থেকে শুরু — একটা proxy-তে সব চাপ পড়ে না
  const start = proxyCursor++ % CORS_PROXIES.length;
  const order = [...CORS_PROXIES.slice(start), ...CORS_PROXIES.slice(0, start)];
  for (const proxy of order) {
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 10000);
      const res = await fetch(proxy(url), { signal: ctrl.signal, cache: "no-store" });
      clearTimeout(t);
      if (!res.ok) continue;
      const text = await res.text();
      if (text.includes("<item") || text.includes("<entry")) return text;
    } catch { /* পরের proxy চেষ্টা */ }
  }
  return null;
}

function xmlText(el: Element, tag: string): string {
  return el.getElementsByTagName(tag)[0]?.textContent?.trim() || "";
}

function parseLiveFeed(xml: string, meta: (typeof LIVE_FEEDS)[number]): FeedItem[] {
  const doc = new DOMParser().parseFromString(xml, "text/xml");
  const nodes = [...doc.getElementsByTagName("item"), ...doc.getElementsByTagName("entry")];
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" });
  const out: FeedItem[] = [];
  for (const node of nodes.slice(0, 25)) {
    const title = xmlText(node, "title").replace(/<[^>]+>/g, "").trim();
    let link = xmlText(node, "link");
    if (!link || !/^https?:/.test(link)) {
      const linkEl = [...node.getElementsByTagName("link")].find((l) => l.getAttribute("href"));
      link = linkEl?.getAttribute("href") || "";
    }
    if (!title || !/^https?:/.test(link)) continue;
    const summaryRaw = xmlText(node, "description") || xmlText(node, "summary") || xmlText(node, "content");
    const summary = summaryRaw.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 280);
    if (meta.filter && !meta.filter.test(`${title} ${summary}`)) continue;

    // ছবি: media:content / media:thumbnail / enclosure / description-এর img
    let image = "";
    for (const el of [...node.getElementsByTagName("*")]) {
      const name = el.localName;
      if (name === "content" || name === "thumbnail" || name === "enclosure") {
        const u = el.getAttribute("url") || "";
        if (/^https:\/\//.test(u) && !/\.mp[34](\?|$)/i.test(u)) { image = u; break; }
      }
    }
    if (!image) {
      const img = summaryRaw.match(/<img[^>]+src=["'](https:\/\/[^"']+)["']/i);
      if (img) image = img[1];
    }
    if (!image) continue; // ছবি ছাড়া খবর যোগ হবে না

    const dateRaw = xmlText(node, "pubDate") || xmlText(node, "published") || xmlText(node, "updated");
    const d = dateRaw ? new Date(dateRaw) : null;
    const valid = d && !Number.isNaN(d.getTime()) ? d : null;
    const date = valid
      ? valid.toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" })
      : today;
    out.push({
      category: meta.category, title, summary: summary || title, source: meta.source, date,
      ...(valid ? { datetime: valid.toISOString() } : {}), url: link, image,
    });
  }
  return out;
}

function imageLoads(url: string): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image();
    const t = setTimeout(() => resolve(false), 8000);
    img.referrerPolicy = "no-referrer";
    img.onload = () => { clearTimeout(t); resolve(img.naturalWidth >= 200); };
    img.onerror = () => { clearTimeout(t); resolve(false); };
    img.src = url;
  });
}

export default function FeedList() {
  const baseItems = useMemo(() => getAllFeedItems(), []);
  const [liveItems, setLiveItems] = useState<FeedItem[]>([]);
  const [newCount, setNewCount] = useState(0);
  const [newUrls, setNewUrls] = useState<Set<string>>(new Set());
  const knownRef = useRef<Set<string> | null>(null);
  if (!knownRef.current) {
    knownRef.current = new Set(baseItems.flatMap((it) => [it.url, it.title.toLowerCase()]));
  }
  const items = useMemo(() => {
    const seen = new Set<string>();
    const merged = [...liveItems, ...baseItems].filter((it) => {
      if (seen.has(it.url)) return false;
      seen.add(it.url);
      return true;
    });
    // সঠিক সময় অনুযায়ী — সবচেয়ে নতুন সবার উপরে (ব্রাউজারে আসা নতুন খবরও)
    merged.sort((a, b) => sortTime(b) - sortTime(a));
    return merged;
  }, [liveItems, baseItems]);

  // খবর প্রকাশ হলেই Feed-এ ঢুকবে — পেজ খোলার সাথে সাথে প্রথম চেক, তারপর
  // প্রতি ৫ সেকেন্ডে চেক। ১৬টা ফিড একসাথে চেক করলে proxy/প্রকাশক ব্লক
  // করে দিতে পারে, তাই ফিডগুলো ৪টা করে ভাগে ঘুরিয়ে চেক হয়: প্রতিবার
  // এক ভাগ, পুরো ঘূর্ণন ~২০ সেকেন্ডে — প্রতিটা সূত্রে চাপ কম, অথচ নতুন
  // খবর প্রায় সাথে সাথেই ধরা পড়ে। ট্যাব hidden থাকলে ৫ মিনিটে একবার
  // সব ফিড (ব্যাটারি/ডেটা বাঁচাতে), ট্যাবে ফিরলেই সাথে সাথে চেক।
  useEffect(() => {
    let stopped = false;
    let checking = false;
    let timer: ReturnType<typeof setTimeout> | null = null;
    // AI আর Student ফিড মিশিয়ে ভাগ — প্রতিটা ভাগেই দুই ধরনের খবর থাকে
    const groups: (typeof LIVE_FEEDS)[] = [[], [], [], []];
    LIVE_FEEDS.forEach((feed, i) => groups[i % groups.length].push(feed));
    let groupCursor = 0;
    const schedule = (startedAt: number) => {
      if (stopped) return;
      if (timer) clearTimeout(timer);
      const wait = document.visibilityState === "visible"
        ? Math.max(0, 5_000 - (Date.now() - startedAt))
        : 300_000;
      timer = setTimeout(check, wait);
    };
    const check = async () => {
      if (stopped || checking) return;
      checking = true;
      const startedAt = Date.now();
      try {
        const feeds = document.visibilityState === "visible"
          ? groups[groupCursor++ % groups.length]
          : LIVE_FEEDS;
        // ভাগের ফিডগুলো সমান্তরালে — একটার জন্য আরেকটা অপেক্ষা করে না
        const results = await Promise.all(
          feeds.map(async (feed) => {
            const xml = await fetchViaProxy(feed.url);
            return xml ? parseLiveFeed(xml, feed) : [];
          }),
        );
        if (stopped) return;
        const known = knownRef.current!;
        const candidates: FeedItem[] = [];
        for (const it of results.flat()) {
          if (known.has(it.url) || known.has(it.title.toLowerCase())) continue;
          known.add(it.url);
          known.add(it.title.toLowerCase());
          candidates.push(it);
        }
        // ছবি যাচাইও সমান্তরালে; ছবি ছাড়া/ভাঙা ছবির খবর ঢুকবে না
        const checked = await Promise.all(
          candidates.map(async (it) => ((await imageLoads(it.image!)) ? it : null)),
        );
        const found = checked.filter((it): it is FeedItem => it !== null);
        if (!stopped && found.length > 0) {
          found.sort((a, b) => sortTime(b) - sortTime(a));
          setLiveItems((prev) => [...found, ...prev]);
          setNewUrls((prev) => new Set([...prev, ...found.map((it) => it.url)]));
          setNewCount((c) => c + found.length);
        }
      } finally {
        checking = false;
        schedule(startedAt);
      }
    };
    const onVisible = () => {
      if (document.visibilityState === "visible") void check();
      else schedule(Date.now());
    };
    const onOnline = () => void check();
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("online", onOnline);
    void check(); // পেজ খোলার সাথে সাথেই প্রথম চেক
    return () => {
      stopped = true;
      if (timer) clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("online", onOnline);
    };
  }, []);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(PAGE_SIZE);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);

  const q = query.trim().toLowerCase();
  const filtered = useMemo(() => {
    if (!q) return items;
    const words = q.split(/\s+/).filter(Boolean);
    return items.filter((it) => {
      const hay = `${it.title} ${it.summary} ${it.source} ${it.category === "ai" ? "ai news" : "student news"}`.toLowerCase();
      return hay.includes(q) || words.every((w) => hay.includes(w));
    });
  }, [items, q]);

  const suggestions = q ? filtered.slice(0, 6) : [];

  const visible = filtered.slice(0, count);
  const hasMore = count < filtered.length;

  useEffect(() => { setCount(PAGE_SIZE); }, [q]);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || !hasMore) return;
    const loadMore = () =>
      setCount((c) => Math.min(c + PAGE_SIZE, filtered.length));
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) loadMore();
      },
      { rootMargin: "800px 0px" },
    );
    io.observe(el);
    // মোবাইল/in-app ব্রাউজারে IntersectionObserver মিস করলে scroll fallback —
    // sentinel স্ক্রিনের কাছাকাছি এলেই আরও খবর লোড হবে
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight + 800) loadMore();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [filtered.length, count, hasMore]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  return (
    <div className="pb-8 text-ink">
      {/* Feed পেজে শুধু ব্যাক বাটন + Student Tools লোগো (বড় সাইট হেডার নেই) */}
      <div className="flex items-center gap-3 px-1 pb-1 pt-1">
        <button
          type="button"
          aria-label="পিছনে যাও"
          onClick={() => (window.history.length > 1 ? window.history.back() : (window.location.href = BASE_PATH + "/"))}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/90 bg-white/75 text-[18px] font-bold leading-none text-navy shadow-[0_6px_18px_rgba(23,59,112,0.10)]"
        >
          ←
        </button>
        <Link href="/" className="flex items-center gap-2 text-[16px] font-extrabold text-navy">
          <span className="flex h-[30px] w-[30px] items-center justify-center rounded-lg bg-navy text-[15px] text-white">S</span>
          Student Tools
        </Link>
      </div>
      {/* News হেডার + সার্চ (ডেমোর মতো sticky) */}
      <div className="sticky top-0 z-40 -mx-1 border-b border-white/70 bg-lavender-1/85 px-1 pb-2.5 pt-2 backdrop-blur-md">
        <h1 className="mb-2 text-[17px] font-extrabold text-navy">News{feedFetchedAt ? <span className="ml-2 align-middle text-[11px] font-bold text-accent">· auto</span> : null}{newCount > 0 ? <span className="ml-2 align-middle rounded-full bg-[#006a4e] px-2.5 py-0.5 text-[11px] font-bold text-white">{newCount.toLocaleString("bn-BD")}টা নতুন খবর এসেছে</span> : null}</h1>
        <div ref={boxRef} className="relative">
          <div className="flex items-center gap-2.5 rounded-full border border-white/90 bg-white/85 px-4 py-2 shadow-[0_10px_28px_rgba(23,59,112,0.10)] focus-within:ring-2 focus-within:ring-accent/40">
            <span className="text-[16px] text-muted">🔍</span>
            <input
              type="search"
              value={query}
              autoComplete="off"
              onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
              onFocus={() => setOpen(true)}
              placeholder="খবর খুঁজুন..."
              aria-label="খবর খুঁজুন"
              className="min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button type="button" aria-label="মুছুন" onClick={() => setQuery("")} className="text-[18px] leading-none text-muted">
                ✕
              </button>
            )}
          </div>
          {open && q && (
            <div className="animate-dropdown absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-[24px] border border-white/80 bg-white/95 shadow-[0_18px_44px_rgba(23,59,112,0.16)] backdrop-blur">
              {suggestions.length > 0 ? suggestions.map((it) => (
                <a
                  key={it.url + it.title}
                  href={it.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 px-4 py-3 text-left hover:bg-accent/5"
                  onClick={() => setOpen(false)}
                >
                  <span className="mt-0.5 shrink-0 rounded-full bg-accent/10 px-2.5 py-0.5 text-[12px] font-bold text-navy">
                    {it.category === "ai" ? "AI" : "Student"}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[15px] font-bold text-navy">{it.title}</span>
                    <span className="block truncate text-[13px] text-muted">{it.source} · {relativeTime(it)}</span>
                  </span>
                </a>
              )) : (
                <p className="px-4 py-3 text-[14.5px] text-muted">কোনো খবর মিলল না</p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Feed */}
      <div className="pt-3">
        {filtered.length === 0 ? (
          <div className="glass rounded-[20px] px-5 py-16 text-center text-muted">
            <h3 className="mb-2 text-[18px] font-bold text-navy">কোনো খবর পাওয়া যায়নি</h3>
            <p>অন্য কিওয়ার্ড দিয়ে চেষ্টা করুন</p>
          </div>
        ) : (
          <>
            <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {visible.map((it) => (
                <FeedCard key={it.url + it.title} it={it} isNew={newUrls.has(it.url)} />
              ))}
            </div>
            {hasMore ? (
              <div ref={sentinelRef} className="mt-8 text-center">
                <button
                  type="button"
                  onClick={() => setCount((c) => Math.min(c + PAGE_SIZE, filtered.length))}
                  className="rounded-full border border-navy/20 bg-white/75 px-7 py-3 text-[15px] font-bold text-navy hover:bg-white"
                >
                  আরও পুরনো খবর দেখাও
                </button>
                <p className="mt-3 text-sm text-muted">
                  নিচে স্ক্রল করলেও আগের দিনের খবর আসতে থাকবে
                </p>
              </div>
            ) : (
              <p className="mt-8 text-center text-[15px] font-semibold text-muted">
                আপাতত এই পর্যন্তই — প্রতিদিন নতুন খবর যোগ হচ্ছে, পুরনো খবরও থেকে যাবে।
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
