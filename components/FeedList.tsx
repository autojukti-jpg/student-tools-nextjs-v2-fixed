"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { feedItems, type FeedItem } from "@/lib/feed-data";

const PAGE_SIZE = 10;

const bnDate = (iso: string) =>
  new Date(`${iso}T00:00:00+06:00`).toLocaleDateString("bn-BD", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  });

/** আজ / গতকাল / তারিখ — ঢাকার সময় অনুযায়ী */
function dayLabel(iso: string): string {
  const today = new Date().toLocaleDateString("en-CA", {
    timeZone: "Asia/Dhaka",
  });
  const yesterday = new Date(Date.now() - 86_400_000).toLocaleDateString(
    "en-CA",
    { timeZone: "Asia/Dhaka" },
  );
  if (iso === today) return `আজ · ${bnDate(iso)}`;
  if (iso === yesterday) return `গতকাল · ${bnDate(iso)}`;
  return bnDate(iso);
}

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

function FeedCard({ it }: { it: FeedItem }) {
  const [liked, setLiked] = useState(false);
  const [copied, setCopied] = useState(false);
  const share = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      if (navigator.share) await navigator.share({ title: it.title, url: it.url });
      else {
        await navigator.clipboard.writeText(it.url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch { /* ব্যবহারকারী বাতিল করলে কিছু নয় */ }
  };
  return (
    <article className="glass overflow-hidden rounded-[20px]">
      <a href={it.url} target="_blank" rel="noopener noreferrer" className="block">
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          {it.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={it.image} alt={it.title} loading="lazy" className="h-full w-full object-cover" />
          ) : (
            <div className={`flex h-full w-full items-center justify-center text-[64px] ${it.category === "ai" ? "bg-gradient-to-br from-[#321080] via-[#6418C8] to-[#32D9E8]" : "bg-gradient-to-br from-[#173B70] via-[#2E6BFF] to-[#32D9E8]"}`}>
              {it.category === "ai" ? "🤖" : "🎓"}
            </div>
          )}
          <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[12.5px] font-bold text-white ${it.category === "ai" ? "bg-accent" : "bg-navy"}`}>
            {it.category === "ai" ? "🤖 AI News" : "🎓 Student News"}
          </span>
        </div>
        <div className="p-5 pb-3">
          <h3 className="text-[20px] font-bold leading-snug text-ink">{it.title}</h3>
          <p className="mt-2 line-clamp-3 text-[15px] leading-[1.65] text-muted">{it.summary}</p>
        </div>
      </a>
      <div className="flex items-center gap-3 px-5 pb-5 pt-1 text-[13.5px] font-semibold text-muted">
        <span className="min-w-0 truncate">{it.source}</span>
        <span className="shrink-0">· {relativeTime(it.date)}</span>
        <span className="ml-auto flex shrink-0 items-center gap-1">
          <button type="button" aria-label="লাইক" onClick={() => setLiked(!liked)} className="rounded-full p-2 text-[18px] leading-none hover:bg-black/5">
            {liked ? "❤️" : "🤍"}
          </button>
          <button type="button" aria-label="শেয়ার" onClick={share} className="rounded-full p-2 text-[18px] leading-none hover:bg-black/5">
            {copied ? "✓" : "↗"}
          </button>
        </span>
      </div>
    </article>
  );
}

/**
 * একটানা Feed — আজকের খবর আগে, তারপর গতকাল, এভাবে পিছনে সব পুরনো খবর।
 * নিচে স্ক্রল করলে ধাপে ধাপে আরও পুরনো খবর লোড হয় (infinite scroll),
 * বাটনও আছে বিকল্প হিসেবে। পুরনো খবর কখনো মোছে না — আর্কাইভ বাড়তেই থাকে।
 */
export default function FeedList() {
  const items = useMemo(
    () => [...feedItems].sort((a, b) => b.date.localeCompare(a.date)),
    [],
  );
  const [count, setCount] = useState(PAGE_SIZE);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const visible = items.slice(0, count);
  const hasMore = count < items.length;

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || !hasMore) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setCount((c) => Math.min(c + PAGE_SIZE, items.length));
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [hasMore, items.length, count]);

  // তারিখ অনুযায়ী ভাগ — আজ, গতকাল, তার আগের দিন...
  const groups: { date: string; list: FeedItem[] }[] = [];
  visible.forEach((it) => {
    const g = groups.find((x) => x.date === it.date);
    if (g) g.list.push(it);
    else groups.push({ date: it.date, list: [it] });
  });

  return (
    <div>
      {groups.map((g) => (
        <section key={g.date} className="mt-8">
          <h2 className="text-[20px] font-bold text-navy">
            {dayLabel(g.date)}
          </h2>
          <div className="mt-4 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {g.list.map((it) => (
              <FeedCard key={it.url + it.title} it={it} />
            ))}
          </div>
        </section>
      ))}

      {hasMore ? (
        <div ref={sentinelRef} className="mt-10 text-center">
          <button
            type="button"
            onClick={() =>
              setCount((c) => Math.min(c + PAGE_SIZE, items.length))
            }
            className="rounded-full bg-navy px-7 py-3.5 text-[15.5px] font-bold text-white"
          >
            আরও পুরনো খবর দেখাও
          </button>
          <p className="mt-3 text-sm text-muted">
            নিচে স্ক্রল করলেও আগের দিনের খবর আসতে থাকবে
          </p>
        </div>
      ) : (
        <p className="mt-10 text-center text-[15px] font-semibold text-muted">
          আপাতত এই পর্যন্তই — প্রতিদিন নতুন খবর যোগ হচ্ছে, পুরনো খবরও থেকে
          যাবে।
        </p>
      )}
    </div>
  );
}
