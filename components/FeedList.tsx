"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { getAllFeedItems, feedFetchedAt, type FeedItem } from "@/lib/feed";

const PAGE_SIZE = 10;

function relativeTime(iso: string): string {
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" });
  const diff = Math.round(
    (new Date(`${today}T00:00:00+06:00`).getTime() -
      new Date(`${iso}T00:00:00+06:00`).getTime()) / 86_400_000,
  );
  if (diff <= 0) return "আজ";
  if (diff === 1) return "গতকাল";
  return `${diff.toLocaleString("bn-BD")} দিন আগে`;
}

const SOURCE_COLORS = ["#006a4e", "#e53935", "#1e88e5", "#7b1fa2", "#ef6c00", "#0277bd", "#c2185b", "#1565c0", "#2e7d32", "#6a1b9a"];
const sourceColor = (name: string) =>
  SOURCE_COLORS[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % SOURCE_COLORS.length];
const sourceInitial = (name: string) =>
  name.replace(/[^A-Za-z\u0980-\u09FF]/g, "").slice(0, 2).toUpperCase() || "N";

function FeedCard({ it }: { it: FeedItem }) {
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
    <article className="overflow-hidden bg-[#1e1e1e] sm:rounded-lg">
      <a href={it.url} target="_blank" rel="noopener noreferrer" className="block">
        {it.image && !imgFailed ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={it.image} alt={it.title} loading="lazy" referrerPolicy="no-referrer" onError={() => setImgFailed(true)} className="block h-[210px] w-full bg-[#2a2a2a] object-cover" />
        ) : (
          <div className={`flex h-[210px] w-full items-center justify-center text-[84px] leading-none ${ai ? "bg-gradient-to-br from-[#1b0645] via-[#321080] to-[#6418C8]" : "bg-gradient-to-br from-[#0a1f3d] via-[#173B70] to-[#2E6BFF]"}`}>
            {ai ? "🤖" : "🎓"}
          </div>
        )}
      </a>
      <div className="px-3.5 pb-2.5 pt-3">
        <span className="mb-1.5 inline-block text-[11px] font-semibold tracking-[0.3px] text-[#8ab4f8]">
          {ai ? "AI News" : "Student News"}
        </span>
        <a href={it.url} target="_blank" rel="noopener noreferrer">
          <h3 className="line-clamp-3 text-[16px] font-semibold leading-[1.45] text-[#f1f1f1]">
            {it.title}
          </h3>
        </a>
        <div className="mt-2.5 flex items-center gap-2 text-[12.5px] text-[#9e9e9e]">
          <span
            className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white"
            style={{ background: sourceColor(it.source) }}
          >
            {sourceInitial(it.source)}
          </span>
          <span className="min-w-0 truncate font-medium text-[#bbb]">{it.source}</span>
          <span className="h-[3px] w-[3px] shrink-0 rounded-full bg-[#666]" />
          <span className="shrink-0">{relativeTime(it.date)}</span>
          <span className="ml-auto flex shrink-0 items-center gap-[18px] text-[16px] text-[#888]">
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
 * ডার্ক Discover-স্টাইল Feed (Emon-এর ডেমো অনুযায়ী) — উপরে "News" হেডার +
 * গোল সার্চ বার, সার্চে লিখলেই সাজেশন + খবর ফিল্টার। আজকের খবর আগে,
 * স্ক্রল করলে গতকাল, তার আগের দিন — আর্কাইভের শেষ পর্যন্ত। প্রতিদিন
 * নতুন খবর যোগ হয়, আর্কাইভ বাড়তেই থাকে; পুরনো খবর repeat হয় না।
 */
export default function FeedList() {
  const items = useMemo(() => getAllFeedItems(), []);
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
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting))
          setCount((c) => Math.min(c + PAGE_SIZE, filtered.length));
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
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
    <div className="-mx-4 bg-[#121212] pb-8 text-[#e8e8e8] sm:-mx-6 sm:rounded-2xl">
      {/* News হেডার + সার্চ (ডেমোর মতো sticky) */}
      <div className="sticky top-0 z-40 border-b border-[#2a2a2a] bg-[#1a1a1a] px-4 pb-3.5 pt-3 sm:rounded-t-2xl">
        <h1 className="mb-3 text-[20px] font-bold text-white">News{feedFetchedAt ? <span className="ml-2 align-middle text-[11px] font-semibold text-[#8ab4f8]">· auto</span> : null}</h1>
        <div ref={boxRef} className="relative">
          <div className="flex items-center gap-2.5 rounded-full bg-[#2a2a2a] px-4 py-2.5">
            <span className="text-[16px] text-[#888]">🔍</span>
            <input
              type="search"
              value={query}
              autoComplete="off"
              onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
              onFocus={() => setOpen(true)}
              placeholder="খবর খুঁজুন..."
              aria-label="খবর খুঁজুন"
              className="min-w-0 flex-1 bg-transparent text-[15px] text-white outline-none placeholder:text-[#888] [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button type="button" aria-label="মুছুন" onClick={() => setQuery("")} className="text-[18px] leading-none text-[#888]">
                ✕
              </button>
            )}
          </div>
          {open && q && (
            <div className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-[#333] bg-[#1e1e1e] shadow-[0_18px_44px_rgba(0,0,0,0.55)]">
              {suggestions.length > 0 ? suggestions.map((it) => (
                <a
                  key={it.url + it.title}
                  href={it.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 px-4 py-3 text-left hover:bg-[#2a2a2a]"
                  onClick={() => setOpen(false)}
                >
                  <span className="mt-0.5 shrink-0 rounded-full bg-[#2a2a2a] px-2.5 py-0.5 text-[12px] font-bold text-[#8ab4f8]">
                    {it.category === "ai" ? "AI" : "Student"}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[15px] font-semibold text-[#f1f1f1]">{it.title}</span>
                    <span className="block truncate text-[13px] text-[#9e9e9e]">{it.source} · {relativeTime(it.date)}</span>
                  </span>
                </a>
              )) : (
                <p className="px-4 py-3 text-[14.5px] text-[#9e9e9e]">কোনো খবর মিলল না</p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Feed */}
      <div className="px-0 pt-2 sm:px-4">
        {filtered.length === 0 ? (
          <div className="px-5 py-16 text-center text-[#888]">
            <h3 className="mb-2 text-[18px] font-semibold text-[#ccc]">কোনো খবর পাওয়া যায়নি</h3>
            <p>অন্য কিওয়ার্ড দিয়ে চেষ্টা করুন</p>
          </div>
        ) : (
          <>
            <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {visible.map((it) => (
                <FeedCard key={it.url + it.title} it={it} />
              ))}
            </div>
            {hasMore ? (
              <div ref={sentinelRef} className="mt-8 text-center">
                <button
                  type="button"
                  onClick={() => setCount((c) => Math.min(c + PAGE_SIZE, filtered.length))}
                  className="rounded-full bg-[#2a2a2a] px-7 py-3 text-[15px] font-bold text-white hover:bg-[#333]"
                >
                  আরও পুরনো খবর দেখাও
                </button>
                <p className="mt-3 text-sm text-[#888]">
                  নিচে স্ক্রল করলেও আগের দিনের খবর আসতে থাকবে
                </p>
              </div>
            ) : (
              <p className="mt-8 text-center text-[15px] font-semibold text-[#888]">
                আপাতত এই পর্যন্তই — প্রতিদিন নতুন খবর যোগ হচ্ছে, পুরনো খবরও থেকে যাবে।
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
