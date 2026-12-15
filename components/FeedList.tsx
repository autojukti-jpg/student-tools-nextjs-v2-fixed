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
  const ai = it.category === "ai";
  return (
    <article className="group relative aspect-[4/5] overflow-hidden rounded-[22px] shadow-[0_16px_40px_rgba(23,59,112,0.22)]">
      {/* পুরো কার্ডজুড়ে ছবি ব্যাকগ্রাউন্ড */}
      {it.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={it.image} alt={it.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      ) : (
        <div className={`absolute inset-0 flex items-start justify-center pt-16 text-[110px] leading-none ${ai ? "bg-gradient-to-br from-[#1b0645] via-[#321080] to-[#6418C8]" : "bg-gradient-to-br from-[#0a1f3d] via-[#173B70] to-[#2E6BFF]"}`}>
          <span className="drop-shadow-[0_10px_24px_rgba(0,0,0,0.45)]">{ai ? "🤖" : "🎓"}</span>
        </div>
      )}
      {/* নিচে গাঢ় গ্রেডিয়েন্ট — লেখা পড়ার জন্য */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/10" />
      <a href={it.url} target="_blank" rel="noopener noreferrer" className="absolute inset-0 flex flex-col p-5">
        <span className={`w-fit rounded-md px-2.5 py-1 text-[12px] font-extrabold uppercase tracking-wide ${ai ? "bg-[#FFD400] text-black" : "bg-[#22C55E] text-white"}`}>
          {ai ? "🤖 AI News" : "🎓 Student News"}
        </span>
        <span className="mt-auto block">
          <span className="block text-[24px] font-extrabold leading-[1.25] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]">
            {it.title}
          </span>
          <span className="mt-2 line-clamp-2 block text-[14px] leading-[1.6] text-white/85">
            {it.summary}
          </span>
          <span className="mt-4 flex items-center gap-3">
            <span className="rounded-md bg-[#FFD400] px-3 py-1.5 text-[13px] font-extrabold text-black">
              বিস্তারিত পড়ো →
            </span>
            <span className="min-w-0 truncate text-[12.5px] font-semibold text-white/80">
              Source: {it.source} · {relativeTime(it.date)}
            </span>
          </span>
        </span>
      </a>
      <span className="absolute right-3 top-3 flex items-center gap-1">
        <button type="button" aria-label="লাইক" onClick={() => setLiked(!liked)} className="rounded-full bg-black/35 p-2 text-[17px] leading-none backdrop-blur hover:bg-black/55">
          {liked ? "❤️" : "🤍"}
        </button>
        <button type="button" aria-label="শেয়ার" onClick={share} className="rounded-full bg-black/35 p-2 text-[17px] font-bold leading-none text-white backdrop-blur hover:bg-black/55">
          {copied ? "✓" : "↗"}
        </button>
      </span>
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
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
