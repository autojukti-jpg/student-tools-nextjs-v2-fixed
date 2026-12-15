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

function FeedCard({ it }: { it: FeedItem }) {
  return (
    <article className="glass flex flex-col rounded-[20px] p-6">
      <div className="flex flex-wrap items-center gap-2 text-[13px] font-semibold text-muted">
        <span
          className={`rounded-full px-3 py-1 text-[12.5px] font-bold text-white ${
            it.category === "ai" ? "bg-accent" : "bg-navy"
          }`}
        >
          {it.category === "ai" ? "🤖 AI News" : "🎓 Student News"}
        </span>
        <span>{bnDate(it.date)}</span>
        <span>· {it.source}</span>
      </div>
      <h3 className="mt-3 text-[19px] font-bold leading-snug text-ink">
        {it.title}
      </h3>
      <p className="mt-2 flex-1 text-[15px] leading-[1.65] text-muted">
        {it.summary}
      </p>
      <a
        href={it.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-block text-[15px] font-bold text-accent underline"
      >
        আসল খবর পড়ো ↗
      </a>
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
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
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
